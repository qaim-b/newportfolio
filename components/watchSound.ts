import type { Sound } from './watchWorks';

/**
 * The ticking, made on the spot. One beat of a lever escapement is three small
 * knocks within about ten thousandths of a second: the pin meets the fork, a tooth
 * pushes the stone, and the next tooth lands.
 */

/** When each knock comes (s), how loud it is, and its two pitches (Hz). */
type Knock = [at: number, loud: number, low: number, high: number, fade: number];

const KNOCKS: Record<Sound, Knock[]> = {
  beat: [
    [0, 0.35, 4300, 7900, 0.0011],
    [0.0042, 0.3, 5200, 8800, 0.0009],
    [0.0098, 0.8, 3600, 6700, 0.0021],
  ],
  push: [
    [0, 0.5, 900, 2600, 0.006],
    [0.016, 1, 1500, 3900, 0.007],
  ],
  click: [
    [0, 0.9, 1900, 4700, 0.004],
    [0.007, 0.4, 2600, 6100, 0.003],
  ],
};

const LOUDNESS: Record<Sound, number> = { beat: 0.22, push: 0.4, click: 0.34 };

export function openSound() {
  const audio = new AudioContext();
  const make = (knocks: Knock[]) => {
    const rate = audio.sampleRate;
    const buffer = audio.createBuffer(1, Math.ceil(rate * 0.07), rate);
    const wave = buffer.getChannelData(0);
    for (const [at, loud, low, high, fade] of knocks) {
      for (let i = Math.floor(at * rate); i < wave.length; i++) {
        const t = i / rate - at;
        if (t < 0) continue;
        const rattle = (Math.random() * 2 - 1) * Math.exp(-t / (fade * 0.5));
        const ring = Math.sin(2 * Math.PI * low * t) * 0.6 + Math.sin(2 * Math.PI * high * t) * 0.4;
        wave[i] += loud * (ring * Math.exp(-t / fade) + rattle * 0.5) * Math.min(1, t * 6000);
      }
    }
    return buffer;
  };
  const buffers = { beat: make(KNOCKS.beat), push: make(KNOCKS.push), click: make(KNOCKS.click) };

  return {
    play(sound: Sound) {
      if (audio.state !== 'running') return;
      const source = audio.createBufferSource();
      const volume = audio.createGain();
      volume.gain.value = LOUDNESS[sound];
      source.buffer = buffers[sound];
      source.connect(volume).connect(audio.destination);
      source.start();
    },
    /** Must be called from a click: browsers keep a page silent until then. */
    on: () => audio.resume(),
    off: () => audio.suspend(),
    close: () => audio.close(),
  };
}
