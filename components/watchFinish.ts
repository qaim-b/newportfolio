import { Material, Matrix4, Mesh, MeshStandardMaterial, Object3D } from 'three';

/**
 * The marks a watchmaker leaves on metal: Geneva stripes, straight brushing,
 * circles, rays and overlapping spots. They are drawn in the graphics card
 * from each point's place on its part, in mm, so the model needs no pictures.
 */

/** The kind of marks, and for stripes the direction in degrees and the width in mm. */
export type Finish = [kind: string, angle?: number, pitch?: number];

type Shader = { uniforms: Record<string, unknown>; vertexShader: string; fragmentShader: string };

/** For each kind: `across` is the direction the surface leans in, `lean` how much. */
const MARKS: Record<string, (angle: number, pitch: number) => string> = {
  stripes: (angle, pitch) => {
    const turn = (angle * Math.PI) / 180;
    return `
      across = vec2(${Math.cos(turn).toFixed(5)}, ${Math.sin(turn).toFixed(5)});
      float u = dot(onPart, across);
      lean = (fract(u / ${pitch.toFixed(3)}) - 0.5) * 0.42 + scratches(dot(onPart, vec2(-across.y, across.x)) * 0.02 + u * 9.0) * 0.05;`;
  },
  brushed_y: () => 'across = vec2(1.0, 0.0); lean = scratches(onPart.x * 7.0) * 0.2;',
  brushed: () => 'across = vec2(0.0, 1.0); lean = scratches(onPart.y * 7.0) * 0.2;',
  circular: () => 'across = onPart / max(length(onPart), 1e-4); lean = scratches(length(onPart) * 8.0) * 0.17;',
  sunray: () => `
      across = vec2(-onPart.y, onPart.x) / max(length(onPart), 1e-4);
      lean = scratches(atan(onPart.y, onPart.x) * 60.0) * 0.16;`,
  perlage: () => `
      vec2 one = fract(onPart / 0.75) - 0.5;
      vec2 other = fract(onPart / 0.75 + 0.5) - 0.5;
      vec2 spot = dot(one, one) < 0.17 ? one : other;
      across = spot / max(length(spot), 1e-4);
      lean = length(spot) * 0.24 * (1.0 - smoothstep(0.2, 0.7, fwidth(onPart.x)));`,
};

const NOISE = `
varying vec2 onPart;
varying vec3 partX;
varying vec3 partY;
float rough1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float smooth1(float x) { float i = floor(x), f = fract(x); return mix(rough1(i), rough1(i + 1.0), f * f * (3.0 - 2.0 * f)) - 0.5; }
/** Fine lines at two sizes. Each fades out where it would be thinner than a pixel. */
float scratches(float x) {
  float w = fwidth(x);
  return smooth1(x) * (1.0 - smoothstep(0.4, 1.1, w)) + smooth1(x * 3.1 + 7.0) * (1.0 - smoothstep(0.12, 0.36, w)) + smooth1(x * 0.23 + 3.0) * 0.45;
}
`;

/** From the numbers stored in the file to mm on the part. The packed file keeps each mesh in a scale of its own. */
function toPart(mesh: Mesh) {
  mesh.updateMatrix();
  const still = new Matrix4();
  const holder: Object3D | null = mesh.matrix.equals(still) ? mesh.parent : mesh;
  holder?.updateMatrix();
  return holder ? holder.matrix : still;
}

export function addFinish(root: Object3D, finish: Record<string, Finish>) {
  root.traverse((mesh) => {
    if (!(mesh instanceof Mesh) || Array.isArray(mesh.material)) return;
    const base = mesh.material as Material;
    const marks = finish[base.name];
    const lean = marks && MARKS[marks[0]];
    if (!lean || !(base instanceof MeshStandardMaterial)) return;
    const [sx, , , , , sy, , , , , , , tx, ty] = toPart(mesh).elements;
    const material = base.clone();
    const code = lean(marks[1] ?? 0, marks[2] ?? 1);
    material.onBeforeCompile = (shader: Shader) => {
      shader.uniforms.partScale = { value: [sx, sy] };
      shader.uniforms.partShift = { value: [tx, ty] };
      shader.vertexShader =
        'uniform vec2 partScale;\nuniform vec2 partShift;\nvarying vec2 onPart;\nvarying vec3 partX;\nvarying vec3 partY;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          onPart = position.xy * partScale + partShift;
          partX = normalize(mat3(modelViewMatrix) * vec3(1.0, 0.0, 0.0));
          partY = normalize(mat3(modelViewMatrix) * vec3(0.0, 1.0, 0.0));`,
        );
      shader.fragmentShader =
        NOISE +
        shader.fragmentShader.replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          {
            vec2 across;
            float lean;
            ${code}
            normal = normalize(normal + (partX * across.x + partY * across.y) * lean);
          }`,
        );
    };
    // Same marks, same program: only the scale and the shift differ from part to part.
    material.customProgramCacheKey = () => `finish ${marks.join(' ')}`;
    mesh.material = material;
  });
}
