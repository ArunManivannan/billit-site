import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// A TV screen "playing a game" — a procedural shader with several variants
// (racing, grid-shooter, plasma, audio bars, sparks) so every station in the
// arcade shows something different. Cheap, no textures, fully self-contained.
const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform int uVariant;
  uniform vec3 uA;
  uniform vec3 uB;

  float hash(vec2 p){ return fract(sin(dot(floor(p), vec2(12.9898,78.233)))*43758.5453); }

  void main() {
    vec2 uv = vUv;
    vec3 col = vec3(0.0);

    if (uVariant == 0) {            // racing road
      vec2 p = uv - vec2(0.5, 0.35);
      float persp = 1.0 / (abs(p.y) + 0.12);
      float road = smoothstep(0.30, 0.0, abs(p.x * persp * 0.16));
      float dashes = step(0.5, fract(uv.y * persp * 0.30 + uTime * 1.8));
      float centre = smoothstep(0.04, 0.0, abs(p.x)) * dashes;
      col = mix(uA * 0.10, uB * 0.7, road);
      col += uB * centre;
      col += uA * step(0.985, fract(uv.y*20.0)) * 0.3;   // scanlines
    } else if (uVariant == 1) {     // grid shooter
      vec2 g = fract(uv * 9.0 + vec2(0.0, uTime * 0.8));
      float grid = smoothstep(0.86, 1.0, max(g.x, g.y));
      col = mix(uA * 0.10, uB, grid * 0.8);
      vec2 b = floor(uv * 9.0);
      float blip = step(0.93, fract(hash(b) + uTime * 0.6));
      col += uB * blip;
    } else if (uVariant == 2) {     // plasma
      float v = sin(uv.x*11.0 + uTime) + sin(uv.y*9.0 + uTime*1.3)
              + sin((uv.x+uv.y)*8.0 + uTime*0.8);
      col = mix(uA, uB, 0.5 + 0.5*sin(v)) * 0.85;
    } else if (uVariant == 3) {     // audio bars
      float idx = floor(uv.x * 14.0);
      float bar = step(0.12, fract(uv.x * 14.0));
      float h = 0.25 + 0.6 * abs(sin(uTime * 2.3 + idx * 0.9));
      float on = step(uv.y, h);
      col = mix(vec3(0.015), uB, on) * bar + uA * 0.04;
    } else {                        // sparks / matrix
      vec2 id = floor(uv * vec2(16.0, 22.0));
      float n = hash(id);
      float fall = fract(n * 5.0 + uTime * (0.4 + n * 0.6));
      float tw = smoothstep(0.0, 0.15, fall) * smoothstep(1.0, 0.6, fall);
      col = mix(uA * 0.08, uB, tw);
    }

    // subtle vignette on the screen
    col *= smoothstep(1.2, 0.3, distance(uv, vec2(0.5)));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function AnimatedScreen({
  variant,
  a,
  b,
  size = [2.3, 1.32],
}: {
  variant: number;
  a: string;
  b: string;
  size?: [number, number];
}) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uVariant: { value: variant },
      uA: { value: new THREE.Color(a) },
      uB: { value: new THREE.Color(b) },
    }),
    [variant, a, b],
  );

  useFrame((state) => {
    if (mat.current) mat.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh>
      <planeGeometry args={size} />
      <shaderMaterial
        ref={mat}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        toneMapped={false}
      />
    </mesh>
  );
}
