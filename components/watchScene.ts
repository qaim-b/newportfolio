import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BackSide,
  Box3,
  BufferAttribute,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  Euler,
  Group,
  Material,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Quaternion,
  Raycaster,
  Scene,
  Sphere,
  SRGBColorSpace,
  SphereGeometry,
  Texture,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { addFinish } from './watchFinish';
import { WatchWorks, type Button, type Sound, type WatchInfo, type WatchReading } from './watchWorks';

/**
 * The three.js half of the watch viewer: loading, light, motion and input.
 * `WatchViewer` imports it only after the reader asks for the 3D watch.
 *
 * In the model, one unit is a millimetre, the dial faces -Z and 12 o'clock is
 * +Y, so a positive turn about Z is clockwise as seen from the dial.
 */

/** One stop of the tour: where to look, from which side, and what happens there. */
export interface WatchStop {
  /** The point looked at, in mm on the model, and how much around it fits in the picture. */
  at: [number, number, number];
  size: number;
  /** Degrees. A turn of 0 is the dial, 180 the back; a negative tilt looks from below. */
  turn: number;
  tilt: number;
  /** Parts taken off for this stop. */
  hide?: string[];
  /** `ring` turns the bezel back to where it started. */
  run?: ('chrono' | 'reset' | 'bezel' | 'ring' | 'hour' | 'slow' | 'dark')[];
}

export interface WatchScene {
  has: { parts: boolean; wrist: boolean; chrono: boolean; gmt: boolean; cover: boolean; beat: boolean; lume: boolean };
  /** 0 is together, 1 is fully apart. */
  setApart: (amount: number) => void;
  setWrist: (on: boolean) => Promise<void>;
  look: (side: 'front' | 'back') => void;
  press: (button: Button) => void;
  turnBezel: (clicks: number) => void;
  jumpHour: (hours: number) => void;
  setSlow: (on: boolean) => void;
  setDark: (on: boolean) => void;
  setCover: (off: boolean) => void;
  /** Goes to a stop of the tour, or leaves it. */
  visit: (stop: WatchStop | null) => void;
}

interface Options {
  /** The focusable box the canvas goes in. It also receives the pointer and keys. */
  frame: HTMLElement;
  glb: string;
  info: string;
  /** Aborting it stops everything and frees the memory. */
  signal: AbortSignal;
  /** The browser took the 3D context away after the watch had loaded. */
  onLost: () => void;
  /** What the hands show, each time it changes. */
  onReading: (reading: WatchReading) => void;
  onSound: (sound: Sound) => void;
}

/** Thrown when the browser has no WebGL 2. */
export class NoWebGLError extends Error {}

/** The studio wall behind the watch: lighter in the middle, darker at the edges. */
const WALL = ['#8B9197', '#4C5259'];

const TAU = Math.PI * 2;
const RAD = Math.PI / 180;
const FIELD_OF_VIEW = 26;
const LAMP = 1.2;
const MAX_TILT = 85 * RAD;
const MIN_ZOOM = 0.7;
const MAX_ZOOM = 6;
/** How far the last part to leave waits behind the first, as a share of the slider. */
const STAGGER = 0.4;
/** Fast screens refresh far more often than the watch needs. This keeps it near 60 pictures a second. */
const MIN_FRAME_MS = 12;
/** A press shorter than this, in ms and pixels, is a tap on a part and not a turn of the watch. */
const TAP_MS = 350;
const TAP_PX = 6;

const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const Z_AXIS = new Vector3(0, 0, 1);

/** The loader rewrites names ("hour hand" becomes "hour_hand") but keeps the original in userData. */
function findPart(root: Object3D, name: string | undefined): Object3D | undefined {
  if (!name) return undefined;
  const plain = (s: unknown) => String(s ?? '').trim().toLowerCase().replace(/_/g, ' ');
  let found: Object3D | undefined;
  root.traverse((o) => {
    if (!found && (plain(o.userData.name) === plain(name) || plain(o.name) === plain(name))) found = o;
  });
  return found;
}

function eachMaterial(root: Object3D, visit: (material: Material, mesh: Mesh) => void) {
  root.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const materials: Material[] = Array.isArray(o.material) ? o.material : [o.material];
    materials.forEach((m) => visit(m, o));
  });
}

function freeAll(root: Object3D) {
  root.traverse((o) => {
    if (o instanceof Mesh) o.geometry.dispose();
  });
  eachMaterial(root, (material) => {
    Object.values(material).forEach((value) => {
      if (!(value instanceof Texture)) return;
      const image = value.image as { close?: () => void } | null;
      value.dispose();
      image?.close?.();
    });
    material.dispose();
  });
}

/**
 * A photo studio for the metal to reflect: dark floor, grey walls, and soft
 * panels above and beside the camera. The camera looks down -Z.
 */
function makeStudio() {
  const studio = new Scene();

  const room = new SphereGeometry(20, 32, 24);
  const heights = room.getAttribute('position');
  const shades = new Float32Array(heights.count * 3);
  for (let i = 0; i < heights.count; i++) {
    const up = heights.getY(i) / 20;
    // Brighter on the camera's side, so flat steel seen face on is silver and not black.
    const near = Math.max(0, heights.getZ(i) / 20);
    const shade = Math.max(0.06, (0.16 + 0.4 * near) * (1 + (up < 0 ? 1.6 : 1.8) * up));
    shades.fill(shade, i * 3, i * 3 + 3);
  }
  room.setAttribute('color', new BufferAttribute(shades, 3));
  studio.add(new Mesh(room, new MeshBasicMaterial({ vertexColors: true, side: BackSide })));

  const panel = (w: number, h: number, x: number, y: number, z: number, light: number) => {
    const color = new Color(light, light, light);
    const mesh = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color, side: DoubleSide }));
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    studio.add(mesh);
  };
  panel(16, 9, 0, 13, 3, 6); // overhead
  panel(13, 6, -3, 7.5, 13, 1.7); // above the camera
  panel(3, 13, -14, 3, 4, 5); // tall strip, left
  panel(2, 11, 14, 2, 6, 3.5); // tall strip, right
  panel(12, 3, 2, 7, -13, 3); // behind the watch, for the edges

  return studio;
}

/**
 * Clear glass is drawn as reflections only, and tinted stones as solid gloss.
 * True transmission would render the whole watch twice in every frame.
 */
function simplifyGlass(root: Object3D) {
  const clear = new Set<Material>();
  eachMaterial(root, (material) => {
    if (!(material instanceof MeshPhysicalMaterial) || material.transmission === 0) return;
    const { r, g, b } = material.color;
    material.transmission = 0;
    if (Math.min(r, g, b) < 0.6) return;
    material.color.set(0x000000);
    material.metalness = 0;
    material.blending = AdditiveBlending;
    material.transparent = true;
    material.opacity = 1;
    material.depthWrite = false;
    material.specularIntensity = Math.min(material.specularIntensity, 0.2);
    clear.add(material);
  });
  return clear;
}

function makeWall() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const pen = canvas.getContext('2d');
  if (!pen) return new Color(WALL[1]);
  const light = pen.createRadialGradient(256, 225, 20, 256, 225, 370);
  WALL.forEach((color, i) => light.addColorStop(i, color));
  pen.fillStyle = light;
  pen.fillRect(0, 0, 512, 512);
  const wall = new CanvasTexture(canvas);
  wall.colorSpace = SRGBColorSpace;
  return wall;
}

/** Seconds since midnight where the reader is. */
function localSeconds() {
  const now = new Date();
  return now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
}

async function download(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response;
}

const loadModel = async (bytes: ArrayBuffer) =>
  (await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes, '')).scene;

/**
 * Bends the hairspring in the graphics card: the inner end turns with the
 * balance, the outer end stays put, and the coils between open and close.
 */
function bendSpring(spring: Object3D, balance: Object3D) {
  const twist = { value: 0 };
  balance.updateWorldMatrix(true, true);
  const toBalance = balance.matrixWorld.clone().invert();
  spring.traverse((o) => {
    if (!(o instanceof Mesh) || Array.isArray(o.material)) return;
    // The file stores points in a scale of their own. This takes them to mm from the balance's axis.
    const [sx, , , , , sy, , , , , , , tx, ty] = toBalance.clone().multiply(o.matrixWorld).elements;
    const points = o.geometry.getAttribute('position');
    const radii = Array.from({ length: points.count }, (_, i) => Math.hypot(points.getX(i) * sx + tx, points.getY(i) * sy + ty));
    const inner = radii.reduce((a, b) => Math.min(a, b), Infinity);
    const outer = radii.reduce((a, b) => Math.max(a, b), 0);
    const vec2 = (x: number, y: number) => `vec2(${x.toFixed(6)}, ${y.toFixed(6)})`;
    o.material = o.material.clone();
    o.material.onBeforeCompile = (shader: { uniforms: Record<string, unknown>; vertexShader: string }) => {
      shader.uniforms.twist = twist;
      shader.vertexShader = `uniform float twist;\n${shader.vertexShader}`
        .replace(
          '#include <beginnormal_vertex>',
          `#include <beginnormal_vertex>
          vec2 coil = position.xy * ${vec2(sx, sy)} + ${vec2(tx, ty)};
          float bend = -twist * (length(coil) - ${inner.toFixed(6)}) / ${(outer - inner).toFixed(6)};
          mat2 turnCoil = mat2(cos(bend), sin(bend), -sin(bend), cos(bend));
          objectNormal.xy = turnCoil * objectNormal.xy;`,
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          transformed.xy = (turnCoil * coil - ${vec2(tx, ty)}) / ${vec2(sx, sy)};`,
        );
    };
  });
  return twist;
}

export async function openWatch({ frame, glb, info, signal, onLost, onReading, onSound }: Options): Promise<WatchScene> {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch {
    throw new NoWebGLError();
  }

  const scene = new Scene();
  const canvas = renderer.domElement;
  // Undone in reverse order when the signal aborts, or if loading fails.
  const undo: (() => void)[] = [
    () => {
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
    () => freeAll(scene),
  ];
  const close = () => {
    while (undo.length) undo.pop()?.();
  };

  try {
    signal.throwIfAborted();
    const [bytes, moves] = await Promise.all([
      download(glb, signal).then((r) => r.arrayBuffer()),
      download(info, signal).then((r) => r.json() as Promise<WatchInfo>),
    ]);
    const model = await loadModel(bytes);
    scene.add(model);
    signal.throwIfAborted();
    const watch = build(model, moves);
    signal.addEventListener('abort', close, { once: true });
    return watch;
  } catch (error) {
    close();
    throw error;
  }

  function build(model: Group, moves: WatchInfo): WatchScene {
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = true;
    const wall = makeWall();
    scene.background = wall;
    if (wall instanceof Texture) undo.push(() => wall.dispose());

    const studio = makeStudio();
    const pmrem = new PMREMGenerator(renderer);
    const reflections = pmrem.fromScene(studio, 0.015, 0.1, 100, { size: 512 });
    pmrem.dispose();
    freeAll(studio);
    scene.environment = reflections.texture;
    undo.push(() => reflections.dispose());

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Parts and how they move.

    let wrist = findPart(model, 'wrist');
    const wristHome = wrist?.parent;
    wrist?.removeFromParent(); // kept out while the watch itself is measured

    const parts = Object.entries(moves.apart ?? {}).flatMap(([name, travel]) => {
      const node = findPart(model, name);
      return node && Number.isFinite(travel) ? [{ node, travel, rest: node.position.z }] : [];
    });
    const furthest = Math.max(0, ...parts.map((p) => Math.abs(p.travel)));

    // The part with the longest way to go leaves first, so nothing passes through its neighbour.
    const spread = (amount: number) => {
      for (const { node, travel, rest } of parts) {
        const wait = furthest ? STAGGER * (1 - Math.abs(travel) / furthest) : 0;
        node.position.z = rest + travel * smooth(clamp((amount - wait) / (1 - STAGGER), 0, 1));
      }
    };

    const strap = findPart(model, moves.strap);
    const strapHome = strap?.parent;

    // Each part keeps the place it has in the file, and the works add a turn to it.
    const works = new WatchWorks(moves, localSeconds, onSound);
    const spin = new Quaternion();
    const turning = new Map<string, { node: Object3D; rest: Quaternion } | null>();
    const turnPart = (name: string, degrees: number) => {
      let part = turning.get(name);
      if (part === undefined) {
        const node = findPart(model, name);
        part = node ? { node, rest: node.quaternion.clone() } : null;
        turning.set(name, part);
      }
      part?.node.quaternion.copy(part.rest).multiply(spin.setFromAxisAngle(Z_AXIS, (degrees * RAD) % TAU));
    };
    const spring = findPart(model, moves.swing?.spring);
    const balance = findPart(model, moves.swing?.node);
    const twist = spring && balance && bendSpring(spring, balance);

    const { chrono, gmt } = moves;
    const pushers = (['start', 'reset'] as const).flatMap((button) => {
      const node = findPart(model, chrono?.pushers[button][0]);
      return node ? [{ node, button, home: node.position.clone(), way: chrono!.pushers[button] }] : [];
    });
    const days = gmt ? Array.from({ length: 31 }, (_, i) => findPart(model, `${gmt.dates} ${i + 1}`)) : [];
    const cover = (gmt?.cover ?? []).flatMap((name) => findPart(model, name) ?? []);

    // Parts taken off: the cover while the reader has it off, and what a stop of the tour asks for.
    let uncovered = false;
    let hidden: Object3D[] = [];
    const hide = (extra: Object3D[]) => {
      hidden.forEach((node) => (node.visible = true));
      hidden = uncovered ? [...cover, ...extra] : extra;
      hidden.forEach((node) => (node.visible = false));
    };

    let told = '';
    const runWorks = (seconds: number) => {
      works.still = still.matches;
      works.pass(seconds);
      works.place(turnPart);
      if (twist) twist.value = (still.matches ? 0 : works.balance) * RAD;
      for (const { node, button, home, way } of pushers) {
        const down = works.down(button);
        node.position.x = home.x + way[1] * down;
        node.position.y = home.y + way[2] * down;
      }
      if (days.length) {
        const day = hidden.some((node) => node.parent === days[0]?.parent && node.userData.name === `${gmt?.dates} ring`) ? 0 : works.day(new Date());
        days.forEach((node, i) => node && (node.visible = i + 1 === day));
      }
      const reading = works.reading();
      const text = JSON.stringify(reading);
      if (text !== told) onReading(reading);
      told = text;
    };

    // Size of the watch together and apart, so the camera can keep all of it in view.

    const measure = () => {
      model.updateMatrixWorld(true);
      return new Box3().setFromObject(model).getBoundingSphere(new Sphere());
    };
    const together = measure();
    strap?.removeFromParent(); // hidden from behind and when apart, so it does not count there
    const head = measure();
    spread(1);
    const apart = measure();
    spread(0);
    if (strap) strapHome?.add(strap);
    if (wrist && wristHome) {
      wrist.visible = false;
      wristHome.add(wrist);
    }

    // The reader turns the watch, not the camera, so the light stays above it from every side.
    const turntable = new Group();
    scene.add(turntable);
    turntable.add(model);

    if (moves.finish) addFinish(model, moves.finish);
    const glass = simplifyGlass(model);
    model.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      const solid = !(Array.isArray(o.material) ? o.material : [o.material]).some((m) => glass.has(m) || m.transparent);
      o.castShadow = solid;
      o.receiveShadow = solid;
    });
    // Only the watch casts a shadow: the lamp is small, and the sleeve's would be a hard line along the hand.
    wrist?.traverse((o) => (o.castShadow = false));

    // The paint that glows. It takes over as the lights go down.
    const glowing: MeshStandardMaterial[] = [];
    eachMaterial(model, (m) => {
      if (!moves.lume || !(m instanceof MeshStandardMaterial) || m.name !== moves.lume.material || glowing.includes(m)) return;
      m.emissive.set(moves.lume.colour);
      m.emissiveIntensity = 0;
      glowing.push(m);
    });

    const lamp = new DirectionalLight(0xffffff, LAMP);
    lamp.castShadow = true;
    lamp.shadow.mapSize.setScalar(2048);
    lamp.shadow.radius = 3;
    scene.add(lamp);
    undo.push(() => lamp.dispose());

    const camera = new PerspectiveCamera(FIELD_OF_VIEW);

    // View: `want` is what the reader asked for, `now` eases towards it.

    const want = { turn: -0.55, tilt: -0.2, zoom: 1, apart: 0, wrist: 0, dark: 0, near: 0, x: 0, y: 0, z: 0, size: 10 };
    const now = { ...want };
    const keys = Object.keys(want) as (keyof typeof want)[];

    const spot = new Vector3();
    const place = () => {
      spread(now.apart);
      turntable.rotation.copy(new Euler(now.tilt, Math.PI + now.turn, 0, 'XYZ'));
      // The furthest parts leave first, so the view has to open up as fast as they go.
      const reach = smooth(clamp(now.apart / (1 - STAGGER), 0, 1));
      const facing = Math.cos(now.turn) * Math.cos(now.tilt); // 1 from the dial, -1 from the back
      if (strap) strap.visible = !hidden.includes(strap) && now.apart < 0.02 && (facing > -0.15 || Boolean(wrist?.visible));
      // Without its strap the watch is smaller, so the view closes in on the case.
      const bare = strap ? smooth(clamp((0.3 - facing) / 0.9, 0, 1)) * (1 - now.wrist) : 0;
      model.position
        .lerpVectors(together.center, head.center, bare)
        .lerp(apart.center, reach)
        .lerp(spot.set(now.x, now.y, now.z), now.near)
        .negate();

      const whole = together.radius + (head.radius - together.radius) * bare;
      const all = (whole + (apart.radius - whole) * reach) * (1 + 0.4 * now.wrist);
      const radius = all + (now.size - all) * now.near;
      const vertical = (FIELD_OF_VIEW * RAD) / 2;
      // Taken apart, the watch is a long row, so on a wide screen the width is what has to fit.
      const wide = Math.min(1, camera.aspect) + Math.max(0, Math.min(1.5, camera.aspect) - 1) * reach;
      const narrowest = Math.atan(Math.tan(vertical) * wide);
      const distance = (radius * 0.82) / Math.sin(narrowest) / now.zoom;
      camera.position.set(0, 0, distance);
      camera.near = distance / 50;
      camera.far = distance + all * 6;
      camera.updateProjectionMatrix();

      const lit = Math.max(radius, all * 0.35); // close up, parts just outside the picture still cast shadows
      lamp.position.set(-0.5, 1.6, 1).setLength(lit * 3);
      const box = lamp.shadow.camera;
      box.left = box.bottom = -lit;
      box.right = box.top = lit;
      box.near = lit;
      box.far = lit * 5;
      box.updateProjectionMatrix();
      lamp.shadow.normalBias = lit * (0.0015 + 0.02 * now.wrist); // skin curves slowly, so it needs more

      const light = 1 - now.dark;
      lamp.intensity = LAMP * light;
      scene.environmentIntensity = 0.02 + 0.98 * light * light;
      scene.backgroundIntensity = 0.03 + 0.97 * light;
      glowing.forEach((m) => (m.emissiveIntensity = 0.95 * now.dark * now.dark));
    };

    // Drawing: every frame while it runs, or only after a change with reduced motion.

    let request = 0;
    let last = 0;
    let passed = 0;
    /** On the tour the camera takes its time; under the reader's hand it follows at once. */
    let flying = false;
    let onScreen = false;

    const draw = (time: number) => {
      request = 0;
      if (last && time - last < MIN_FRAME_MS) return wake();
      const step = last ? Math.min(0.1, (time - last) / 1000) : 0;
      last = time;
      let moving = false;
      for (const key of keys) {
        const gap = want[key] - now[key];
        if (still.matches || Math.abs(gap) < 0.0005) now[key] = want[key];
        else {
          now[key] += gap * (1 - Math.exp(-step * (flying ? 3 : 9)));
          moving = true;
        }
      }
      runWorks(passed ? (time - passed) / 1000 : 0);
      passed = time;
      place();
      renderer.render(scene, camera);
      if (moving || works.busy || !still.matches) wake();
    };
    const wake = () => {
      if (!request && onScreen && !document.hidden) request = requestAnimationFrame(draw);
    };
    const sleep = () => {
      cancelAnimationFrame(request);
      request = 0;
      last = 0;
    };
    undo.push(sleep);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = frame;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      place();
      // Resizing clears the canvas, so fill it again before the browser paints.
      renderer.render(scene, camera);
    };
    runWorks(0);
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
    frame.append(canvas);
    resize();

    const sizes = new ResizeObserver(resize);
    sizes.observe(frame);
    const sight = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) wake();
      else sleep();
    });
    sight.observe(frame);
    // Keeps the time right when nothing else asks for a new picture.
    const minute = window.setInterval(wake, 60_000);
    undo.push(() => {
      sizes.disconnect();
      sight.disconnect();
      window.clearInterval(minute);
    });

    const listening = { signal };
    document.addEventListener('visibilitychange', () => (document.hidden ? sleep() : wake()), listening);
    still.addEventListener('change', wake, listening);
    canvas.addEventListener('webglcontextlost', () => !signal.aborted && onLost(), listening);

    listenForInput();

    let loadingWrist: Promise<void> | undefined;
    const loadWrist = async ({ file, shift }: NonNullable<WatchInfo['wrist']>) => {
      const arm = await loadModel(await download(file, signal).then((r) => r.arrayBuffer()));
      if (signal.aborted) return freeAll(arm);
      arm.position.set(...shift);
      arm.traverse((o) => (o.receiveShadow = true));
      arm.visible = false;
      model.add(arm);
      wrist = arm;
    };

    const leave = () => {
      want.near = 0;
      hide([]);
    };

    return {
      has: {
        parts: furthest > 0,
        wrist: Boolean(wrist || moves.wrist),
        chrono: Boolean(chrono),
        gmt: Boolean(gmt),
        cover: cover.length > 0,
        beat: Boolean(moves.beat),
        lume: glowing.length > 0,
      },
      setApart(amount) {
        leave();
        // Face on, the parts would only move towards the reader, so turn the watch to show its side.
        if (want.apart === 0 && amount > 0 && Math.abs(Math.cos(want.turn) * Math.cos(want.tilt)) > 0.6) {
          const half = Math.round(want.turn / Math.PI) * Math.PI;
          want.turn = half + (want.turn > half ? 1.05 : -1.05);
          want.tilt = -0.3;
          want.zoom = 1;
        }
        want.apart = clamp(amount, 0, 1);
        if (want.apart > 0) void this.setWrist(false);
        wake();
      },
      async setWrist(on) {
        if (on && !wrist && moves.wrist) {
          loadingWrist ??= loadWrist(moves.wrist).catch((error) => {
            loadingWrist = undefined;
            throw error;
          });
          await loadingWrist;
        }
        if (!wrist) return;
        wrist.visible = on;
        want.wrist = on ? 1 : 0;
        if (on) {
          leave();
          want.apart = 0;
          want.turn = Math.round(want.turn / TAU) * TAU - 0.45;
          want.tilt = -0.4;
          want.zoom = 1;
        }
        wake();
      },
      look(side) {
        leave();
        const offset = side === 'front' ? 0 : Math.PI;
        want.turn = Math.round((want.turn - offset) / TAU) * TAU + offset;
        want.tilt = 0;
        wake();
      },
      press(button) {
        works.press(button);
        wake();
      },
      turnBezel(clicks) {
        works.turnBezel(clicks);
        wake();
      },
      jumpHour(hours) {
        works.jumpHour(hours);
        wake();
      },
      setSlow(on) {
        works.slow = on;
        wake();
      },
      setDark(on) {
        want.dark = on ? 1 : 0;
        wake();
      },
      setCover(off) {
        uncovered = off;
        if (off) this.look('back');
        else leave();
        wake();
      },
      visit(stop) {
        leave();
        flying = true;
        want.zoom = 1;
        if (stop) {
          void this.setWrist(false);
          want.apart = 0;
          [want.x, want.y, want.z] = stop.at;
          want.size = stop.size;
          // Coming from the whole watch, fly straight to the spot and not by way of the last one.
          if (now.near < 0.02) Object.assign(now, { x: want.x, y: want.y, z: want.z, size: want.size });
          want.near = 1;
          const turn = stop.turn * RAD;
          want.turn = Math.round((want.turn - turn) / TAU) * TAU + turn;
          want.tilt = stop.tilt * RAD;
          hide((stop.hide ?? []).flatMap((name) => findPart(model, name) ?? []));
          const run = stop.run ?? [];
          const { running } = works.reading();
          if (run.includes('chrono') && !running) works.press('start');
          if (run.includes('reset')) {
            if (running) works.press('start');
            works.press('reset');
          }
          if (run.includes('bezel')) works.turnBezel(-1);
          if (run.includes('ring')) works.straightenBezel();
          if (run.includes('hour')) works.jumpHour(1);
        }
        wake();
      },
    };

    /** The part under a tap that does something: a pusher, the bezel or the crown. */
    function touch(x: number, y: number) {
      const { left, top, width, height } = frame.getBoundingClientRect();
      const ray = new Raycaster();
      ray.setFromCamera(new Vector2(((x - left) / width) * 2 - 1, 1 - ((y - top) / height) * 2), camera);
      const hits = (node?: Object3D) => (node ? ray.intersectObject(node, true) : []);
      const pusher = pushers.find(({ node }) => hits(node).length);
      if (pusher) works.press(pusher.button);
      else if (gmt && hits(findPart(model, gmt.crown)).length) works.jumpHour(1);
      else if (gmt && Math.cos(now.turn) * Math.cos(now.tilt) > 0.2) {
        const [hit] = hits(findPart(model, gmt.bezel[0]));
        if (hit) works.turnBezel(hit.point.x > turntable.localToWorld(model.position.clone()).x ? 1 : -1);
      }
      wake();
    }

    function listenForInput() {
      const turnBy = (across: number, down: number) => {
        flying = false;
        want.turn += across;
        want.tilt = clamp(want.tilt + down, -MAX_TILT, MAX_TILT);
        wake();
      };
      const zoomBy = (factor: number) => {
        flying = false;
        want.zoom = clamp(want.zoom * factor, MIN_ZOOM, MAX_ZOOM);
        wake();
      };

      // The page scrolls as usual over the watch until the reader clicks, taps or tabs into it.
      let engaged = false;
      const engage = (on: boolean) => {
        engaged = on;
        frame.style.touchAction = on ? 'none' : 'pan-y';
        frame.style.cursor = 'grab';
      };
      engage(frame.matches(':focus-visible'));
      undo.push(() => frame.removeAttribute('style'));

      const pointers = new Map<number, { x: number; y: number }>();
      let tap: { x: number; y: number; time: number } | null = null;
      const pinch = () => {
        const [a, b] = Array.from(pointers.values());
        return Math.hypot(a.x - b.x, a.y - b.y) || 1;
      };

      frame.addEventListener(
        'pointerdown',
        (e) => {
          if (e.button !== 0) return;
          pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
          tap = pointers.size === 1 ? { x: e.clientX, y: e.clientY, time: e.timeStamp } : null;
          frame.setPointerCapture(e.pointerId);
          frame.style.cursor = 'grabbing';
          if (e.pointerType === 'mouse') engaged = true;
        },
        listening,
      );
      frame.addEventListener(
        'pointermove',
        (e) => {
          const from = pointers.get(e.pointerId);
          if (!from) return;
          const before = pointers.size === 2 ? pinch() : 0;
          const across = e.clientX - from.x;
          const down = e.clientY - from.y;
          from.x = e.clientX;
          from.y = e.clientY;
          if (pointers.size === 1) turnBy(across * 0.008, down * 0.008);
          else if (before) zoomBy(pinch() / before);
        },
        listening,
      );
      const lift = (e: PointerEvent) => {
        if (!pointers.delete(e.pointerId)) return;
        if (e.type === 'pointerup' && tap && e.timeStamp - tap.time < TAP_MS && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < TAP_PX) {
          touch(e.clientX, e.clientY);
        }
        // A cancelled touch was the page being scrolled, so it does not count as a tap.
        if (e.type === 'pointerup') engage(true);
        else frame.style.cursor = 'grab';
      };
      frame.addEventListener('pointerup', lift, listening);
      frame.addEventListener('pointercancel', lift, listening);

      frame.addEventListener('focus', () => frame.matches(':focus-visible') && engage(true), listening);
      frame.addEventListener('blur', () => engage(false), listening);
      document.addEventListener(
        'pointerdown',
        (e) => {
          if (!frame.contains(e.target as Node)) engage(false);
        },
        listening,
      );

      frame.addEventListener(
        'wheel',
        (e) => {
          if (!engaged) return;
          e.preventDefault();
          const lines = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
          zoomBy(Math.exp(clamp(-e.deltaY * lines, -150, 150) * (e.ctrlKey ? 0.008 : 0.0015)));
        },
        { passive: false, signal },
      );

      const press: Record<string, () => void> = {
        ArrowLeft: () => turnBy(-0.16, 0),
        ArrowRight: () => turnBy(0.16, 0),
        ArrowUp: () => turnBy(0, -0.16),
        ArrowDown: () => turnBy(0, 0.16),
        '+': () => zoomBy(1.15),
        '=': () => zoomBy(1.15),
        '-': () => zoomBy(1 / 1.15),
        Escape: () => engage(false),
      };
      frame.addEventListener(
        'keydown',
        (e) => {
          if (e.ctrlKey || e.metaKey || e.altKey || !Object.hasOwn(press, e.key)) return;
          e.preventDefault();
          press[e.key]();
        },
        listening,
      );
    }
  }
}
