/**
 * How the parts of a watch move: the escapement's beat, the chronograph with
 * its cam and levers, the 24-hour bezel and the jumping hour hand.
 *
 * It only works out angles. `watchScene` puts them on the model, so all of
 * this runs without a screen.
 */

import type { Finish } from './watchFinish';

/** A part's name and the degrees it turns per unit. */
type Turn = [name: string, degrees: number];
/** A pusher's name and how far it goes in, in mm along X and Y. */
type Push = [name: string, x: number, y: number];

/** The file that says how the parts move. Every key, and every named part, may be missing. */
export interface WatchInfo {
  /** Travel in mm along Z when the watch is fully taken apart. */
  apart?: Record<string, number>;
  /** Degrees per second about the part's own Z. */
  turns?: Record<string, number>;
  /** The strap or bracelet: hidden from behind and when taken apart, where it would cover the movement. */
  strap?: string;
  /** Degrees either side of rest. One beat is one swing from side to side. */
  swing?: {
    node?: string;
    degrees?: number;
    beatsPerSecond?: number;
    /** The hairspring, a part of the balance. */
    spring?: string;
    /** Where the balance stands in the file, in degrees. */
    atRest?: number;
  };
  clock?: { hour?: string; minute?: string; second?: string };
  /** Two beats of the escapement: at each time (in beats), the lever's angle and how many beats the wheels have moved. */
  beat?: { node: string; time: number[]; lever: number[]; wheels: number[] };
  chrono?: {
    second: Turn[];
    minute: Turn[];
    hour: Turn[];
    /** Turned while it runs. */
    coupled: Turn[];
    /** Turned while a pusher is down. */
    start: Turn[];
    reset: Turn[];
    pushers: { start: Push; reset: Push };
  };
  gmt?: {
    bezel: Turn;
    /** Parts that jump with the hour hand. */
    hour: Turn[];
    /** The 24-hour hand. */
    hand: string;
    /** The parts "<dates> 1" to "<dates> 31", of which one shows. */
    dates: string;
    crown: string;
    /** The parts to take off to see the movement. */
    cover: string[];
  };
  /** The marks on each material, by the material's name. */
  finish?: Record<string, Finish>;
  /** The paint that glows in the dark. */
  lume?: { material: string; colour: string };
  /** A wrist in a file of its own, loaded when it is asked for. */
  wrist?: { file: string; shift: [number, number, number] };
}

/** What the page shows next to the watch. */
export interface WatchReading {
  running: boolean;
  /** The chronograph, "0:00:00". */
  elapsed: string;
  /** The hour hand, the 24-hour hand and the 24-hour hand read against the bezel, "14:05". */
  here: string;
  home: string;
  bezel: string;
}

export type Button = 'start' | 'reset';
export type Sound = 'beat' | 'push' | 'click';
export type Place = (name: string, degrees: number) => void;

const SLOW = 1 / 12;
/** How long the hands take to snap back to zero. */
const FLY_BACK = 0.125;
/** One click of the bezel or the hour hand. */
const CLICK = 0.14;

const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const wrap = (n: number, lap: number) => ((n % lap) + lap) % lap;
/** The short way home, which is how a heart-shaped cam falls. */
const shortWay = (n: number, lap: number) => (wrap(n, lap) <= lap / 2 ? wrap(n, lap) : wrap(n, lap) - lap);
const two = (n: number) => String(Math.floor(n)).padStart(2, '0');
const clockText = (seconds: number) => `${two(wrap(seconds, 86_400) / 3600)}:${two((wrap(seconds, 86_400) / 60) % 60)}`;

/** A number that goes to its new value with the small overshoot of a spring falling into a notch. */
class Clicker {
  value = 0;
  private from = 0;
  private since = Infinity;
  by(n: number) {
    this.from = this.shown;
    this.value += n;
    this.since = 0;
  }
  pass(seconds: number) {
    this.since += seconds;
  }
  get moving() {
    return this.since < CLICK;
  }
  get shown() {
    if (!this.moving) return this.value;
    const x = this.since / CLICK;
    return this.from + (this.value - this.from) * (1 - Math.exp(-7 * x) * Math.cos(9 * x));
  }
}

export class WatchWorks {
  /** Seconds the movement has run, as its wheels show them. */
  private shown = 0;
  /** The same without the stops between beats. */
  private mechanical = 0;
  private pace = 1;
  slow = false;
  /** With reduced motion only the hands move, and only to the right time. */
  still = false;

  private readonly beats: number;
  /** The clock is this far ahead of the movement, in seconds since midnight. */
  private ahead: number;

  private running = false;
  private total = 0;
  private startedAt = 0;
  private homeFrom = 0;
  private homeSince = Infinity;
  private coupled = 0;
  private readonly pressed = { start: Infinity, reset: Infinity };

  private readonly bezel = new Clicker();
  private readonly jumps = new Clicker();

  constructor(
    private readonly info: WatchInfo,
    /** Seconds since midnight where the reader is. */
    private readonly now: () => number,
    private readonly onSound: (sound: Sound) => void = () => {},
  ) {
    this.beats = info.swing?.beatsPerSecond || 6;
    this.ahead = now();
  }

  /** Beats the wheels have moved after `beats` beats: a short run, then a stop. */
  private wheels(beats: number) {
    const table = this.info.beat;
    if (!table) return beats;
    const pair = Math.floor(beats / 2) * 2;
    return pair + this.look(table.wheels, beats - pair);
  }

  private look(values: number[], at: number) {
    const time = this.info.beat!.time;
    let low = 0;
    let high = time.length - 1;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (time[middle] <= at) low = middle;
      else high = middle;
    }
    const part = clamp((at - time[low]) / (time[high] - time[low] || 1), 0, 1);
    return values[low] + (values[high] - values[low]) * part;
  }

  /** Moves everything on by `seconds` of the reader's time. */
  pass(seconds: number) {
    const paceNow = this.slow ? SLOW : 1;
    this.pace += (paceNow - this.pace) * (1 - Math.exp(-seconds * 8));
    if (Math.abs(paceNow - this.pace) < 0.002) this.pace = paceNow;
    const before = Math.floor(this.mechanical * this.beats + 0.5);
    this.mechanical += seconds * (this.still ? 1 : this.pace);
    if (!this.still && Math.floor(this.mechanical * this.beats + 0.5) !== before) this.onSound('beat');
    this.shown = this.wheels(this.mechanical * this.beats) / this.beats;

    // After slow motion the hands run to the right time again.
    const late = shortWay(this.now() - this.ahead - this.mechanical, 86_400);
    if (this.still) this.ahead += late;
    else if (!this.slow && Math.abs(late) > 0.05) this.ahead += late * (1 - Math.exp(-seconds * 4));

    this.coupled = clamp(this.coupled + (this.running ? seconds : -seconds) / 0.06, 0, 1);
    this.homeSince += seconds;
    this.pressed.start += seconds;
    this.pressed.reset += seconds;
    this.bezel.pass(seconds);
    this.jumps.pass(seconds);
  }

  /** True while something other than the time is on the move. */
  get busy() {
    return (
      this.running ||
      this.homeSince < FLY_BACK ||
      this.pressed.start < 0.3 ||
      this.pressed.reset < 0.3 ||
      this.bezel.moving ||
      this.jumps.moving
    );
  }

  press(button: Button) {
    if (!this.info.chrono) return;
    this.pressed[button] = 0;
    this.onSound('push');
    if (button === 'start') {
      if (this.running) this.total = this.elapsed;
      else this.startedAt = this.shown;
      this.running = !this.running;
    } else if (!this.running) {
      // While it runs, the cam keeps the hammers up and this pusher does nothing.
      this.homeFrom = this.total;
      this.homeSince = 0;
      this.total = 0;
    }
  }

  /** Clicks of one hour, clockwise when positive. */
  turnBezel(clicks: number) {
    this.bezel.by(clicks);
    this.onSound('click');
  }

  straightenBezel() {
    if (this.bezel.value) this.turnBezel(-this.bezel.value);
  }

  jumpHour(hours: number) {
    this.jumps.by(hours);
    this.onSound('click');
  }

  private get elapsed() {
    return this.total + (this.running ? this.shown - this.startedAt : 0);
  }

  reading(): WatchReading {
    const home = this.ahead + this.shown;
    const time = Math.floor(this.elapsed + 1e-6);
    return {
      running: this.running,
      elapsed: `${Math.floor(time / 3600)}:${two((time / 60) % 60)}:${two(time % 60)}`,
      here: clockText(home + this.jumps.value * 3600),
      home: clockText(home),
      bezel: clockText(home - this.bezel.value * 3600),
    };
  }

  /** The day of the month in the window, for the reader's own date `today`. */
  day(today: Date) {
    const hours = Math.floor((wrap(this.ahead + this.shown, 86_400) + this.jumps.value * 3600) / 86_400);
    return new Date(today.getFullYear(), today.getMonth(), today.getDate() + hours).getDate();
  }

  /** The balance's angle from the middle of its swing. */
  get balance() {
    const { degrees = 0, atRest } = this.info.swing ?? {};
    const phase = Math.PI * this.beats * this.mechanical;
    // Files without a beat table start in the middle of a swing.
    return this.info.beat || atRest !== undefined ? degrees * Math.cos(phase) : degrees * Math.sin(phase);
  }

  /** Gives every moving part its angle, in degrees from where it stands in the file. */
  place(put: Place) {
    const { turns, beat, clock, chrono, gmt, swing } = this.info;
    const time = this.ahead + this.shown;
    const jump = this.jumps.shown;
    const extra = new Map<string, number>(gmt?.hour.map(([name, degrees]) => [name, degrees * jump]));

    if (!this.still) {
      for (const [name, speed] of Object.entries(turns ?? {})) put(name, speed * this.shown + (extra.get(name) ?? 0));
      if (swing?.node) put(swing.node, this.balance - (swing.atRest ?? 0));
      if (beat) put(beat.node, this.look(beat.lever, wrap(this.mechanical * this.beats, 2)));
    }
    const face = this.still ? Math.floor(time * this.beats) / this.beats : time;
    if (clock?.hour) put(clock.hour, face / 120 + (extra.get(clock.hour) ?? 0));
    if (clock?.minute) put(clock.minute, (face % 3600) / 10);
    if (clock?.second) put(clock.second, (face % 60) * 6);

    if (gmt) {
      put(gmt.bezel[0], gmt.bezel[1] * this.bezel.shown);
      put(gmt.hand, face / 240);
    }
    if (chrono) this.placeChrono(chrono, put);
  }

  private placeChrono(chrono: NonNullable<WatchInfo['chrono']>, put: Place) {
    let second: number;
    let minute: number;
    let hour: number;
    if (this.homeSince < FLY_BACK && !this.running) {
      const left = (1 - this.homeSince / FLY_BACK) ** 2;
      second = shortWay(this.homeFrom, 60) * left;
      minute = shortWay(Math.floor(this.homeFrom / 60), 30) * left;
      hour = shortWay(this.homeFrom / 3600, 12) * left;
    } else {
      const { elapsed } = this;
      second = elapsed % 60;
      // A finger on the seconds wheel pushes the minute counter on as the minute ends.
      minute = Math.floor(elapsed / 60) + smooth(clamp((second - 59.6) / 0.4, 0, 1));
      hour = elapsed / 3600;
    }
    for (const [name, degrees] of chrono.second) put(name, degrees * second);
    for (const [name, degrees] of chrono.minute) put(name, degrees * minute);
    for (const [name, degrees] of chrono.hour) put(name, degrees * hour);
    for (const [name, degrees] of chrono.coupled) put(name, degrees * this.coupled);
    for (const [name, degrees] of chrono.start) put(name, degrees * this.down('start'));
    for (const [name, degrees] of chrono.reset) put(name, degrees * this.down('reset') * (this.running ? 0.2 : 1));
  }

  /** How far a pusher is in, 0 to 1. */
  down(button: Button) {
    const since = this.pressed[button];
    return smooth(clamp(since / 0.07, 0, 1)) * (1 - smooth(clamp((since - 0.16) / 0.14, 0, 1)));
  }
}
