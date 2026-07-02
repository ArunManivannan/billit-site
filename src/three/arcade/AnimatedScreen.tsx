import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// A TV "playing a game". Procedural shader that renders six recognizable games,
// each with its own palette and gameplay, so the stations across the arcade all
// show something different. Self-contained: no textures, no video.
//   0 FIFA (football)  1 Mortal Kombat (fighting)  2 Car race
//   3 GTA (top-down city)  4 Cricket  5 WWE (wrestling)
const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform int uVariant;

  float hash(vec2 p){ return fract(sin(dot(floor(p), vec2(127.1, 311.7))) * 43758.5453); }
  float rect(vec2 uv, vec2 c, vec2 h){ vec2 d = abs(uv - c) - h; return step(max(d.x, d.y), 0.0); }
  float circ(vec2 uv, vec2 c, float r){ return smoothstep(r, r * 0.7, distance(uv, c)); }
  float ring(vec2 uv, vec2 c, float r, float th){ return step(abs(distance(uv, c) - r), th); }
  float outline(vec2 uv, vec2 c, vec2 h, float th){ return clamp(rect(uv, c, h) - rect(uv, c, h - vec2(th)), 0.0, 1.0); }

  // ---------- 0 FIFA: top-down football pitch ----------
  vec3 fifa(vec2 uv, float t){
    vec3 c = mix(vec3(0.10, 0.42, 0.15), vec3(0.08, 0.35, 0.12), step(0.5, fract(uv.y * 7.0)));
    vec3 w = vec3(1.0);
    c = mix(c, w, ring(uv, vec2(0.5, 0.5), 0.12, 0.006));       // centre circle
    c = mix(c, w, rect(uv, vec2(0.5, 0.5), vec2(0.006, 0.5)));  // halfway line
    c = mix(c, w, outline(uv, vec2(0.5, 0.5), vec2(0.46, 0.46), 0.008)); // boundary
    c = mix(c, w, outline(uv, vec2(0.075, 0.5), vec2(0.075, 0.2), 0.008)); // left box
    c = mix(c, w, outline(uv, vec2(0.925, 0.5), vec2(0.075, 0.2), 0.008)); // right box
    // players
    c = mix(c, vec3(0.9, 0.15, 0.15), circ(uv, vec2(0.33 + sin(t) * 0.04, 0.4), 0.02));
    c = mix(c, vec3(0.9, 0.15, 0.15), circ(uv, vec2(0.44, 0.62), 0.02));
    c = mix(c, vec3(0.2, 0.45, 1.0), circ(uv, vec2(0.62, 0.44), 0.02));
    c = mix(c, vec3(0.2, 0.45, 1.0), circ(uv, vec2(0.68 + sin(t * 1.3) * 0.03, 0.6), 0.02));
    vec2 ball = vec2(0.5 + sin(t * 1.4) * 0.28, 0.5 + cos(t * 1.1) * 0.22);
    c = mix(c, w, circ(uv, ball, 0.014));
    // scoreboard
    c = mix(c, vec3(0.02), rect(uv, vec2(0.5, 0.95), vec2(0.16, 0.045)));
    c += vec3(1.0, 0.85, 0.2) * rect(uv, vec2(0.5, 0.95), vec2(0.006, 0.028));
    return c;
  }

  // ---------- 1 Mortal Kombat: two fighters + health bars ----------
  vec3 mortalk(vec2 uv, float t){
    vec3 c = mix(vec3(0.16, 0.02, 0.05), vec3(0.02, 0.0, 0.02), uv.y);
    float fl = 0.16;
    c = mix(vec3(0.05, 0.01, 0.02), c, step(fl, uv.y));
    c += vec3(0.9, 0.2, 0.1) * smoothstep(0.012, 0.0, abs(uv.y - fl)) * 0.7;
    float hp1 = 0.55 + 0.4 * abs(sin(t * 0.5));
    float hp2 = 0.5 + 0.45 * abs(sin(t * 0.4 + 1.0));
    float lb = rect(uv, vec2(0.27, 0.94), vec2(0.22, 0.025));
    c = mix(c, vec3(0.28, 0.0, 0.0), lb);
    c = mix(c, vec3(0.95, 0.85, 0.15), lb * step(uv.x, 0.05 + 0.44 * hp1));
    float rb = rect(uv, vec2(0.73, 0.94), vec2(0.22, 0.025));
    c = mix(c, vec3(0.28, 0.0, 0.0), rb);
    c = mix(c, vec3(0.95, 0.85, 0.15), rb * step(0.95 - 0.44 * hp2, uv.x));
    float atk = sin(t * 3.0);
    // fighter 1 (blue)
    vec2 f1 = vec2(0.36 + atk * 0.03, fl);
    float fig1 = clamp(rect(uv, f1 + vec2(0.0, 0.12), vec2(0.032, 0.10))
      + circ(uv, f1 + vec2(0.0, 0.25), 0.035)
      + rect(uv, f1 + vec2(-0.02, 0.03), vec2(0.013, 0.05)) + rect(uv, f1 + vec2(0.02, 0.03), vec2(0.013, 0.05))
      + rect(uv, f1 + vec2(0.055 + atk * 0.03, 0.15), vec2(0.05, 0.013)), 0.0, 1.0);
    c = mix(c, vec3(0.2, 0.5, 1.0), fig1);
    // fighter 2 (yellow)
    vec2 f2 = vec2(0.64 - atk * 0.03, fl);
    float fig2 = clamp(rect(uv, f2 + vec2(0.0, 0.12), vec2(0.032, 0.10))
      + circ(uv, f2 + vec2(0.0, 0.25), 0.035)
      + rect(uv, f2 + vec2(-0.02, 0.03), vec2(0.013, 0.05)) + rect(uv, f2 + vec2(0.02, 0.03), vec2(0.013, 0.05))
      + rect(uv, f2 + vec2(-0.055 - atk * 0.03, 0.15), vec2(0.05, 0.013)), 0.0, 1.0);
    c = mix(c, vec3(1.0, 0.82, 0.1), fig2);
    c += vec3(1.0, 0.9, 0.4) * circ(uv, vec2(0.5, fl + 0.16), 0.03) * max(0.0, atk) * 0.9;
    return c;
  }

  // ---------- 2 Car race: perspective neon road ----------
  vec3 race(vec2 uv, float t){
    vec3 c = vec3(0.05, 0.01, 0.12);
    c += step(0.992, hash(uv * vec2(60.0, 34.0))) * step(0.55, uv.y) * vec3(0.7, 0.8, 1.0) * 0.6;
    float horizon = 0.52;
    c += vec3(1.0, 0.35, 0.55) * smoothstep(0.16, 0.0, distance(uv, vec2(0.5, horizon))) * step(uv.y, horizon + 0.16) * 0.7;
    if (uv.y < horizon){
      float z = horizon - uv.y;
      float invz = 1.0 / (z + 0.04);
      float w = 0.03 + z * 1.5;
      float xc = uv.x - 0.5;
      float road = step(abs(xc), w);
      c = mix(c, vec3(0.10, 0.03, 0.18), road);
      c += vec3(0.2, 0.9, 1.0) * step(abs(abs(xc) - w), 0.012 + z * 0.02) * 1.4;
      c += vec3(1.0, 0.9, 0.3) * step(0.6, fract(invz * 0.22 - t * 2.5)) * step(abs(xc), w * 0.05);
    }
    c = mix(c, vec3(1.0, 0.15, 0.45), rect(uv, vec2(0.5, 0.12), vec2(0.075, 0.045)));
    c = mix(c, vec3(0.05, 0.02, 0.1), rect(uv, vec2(0.5, 0.14), vec2(0.05, 0.018)));
    c += vec3(1.0, 0.3, 0.1) * (rect(uv, vec2(0.44, 0.09), vec2(0.015, 0.012)) + rect(uv, vec2(0.56, 0.09), vec2(0.015, 0.012)));
    return c;
  }

  // ---------- 3 GTA: top-down city + car + wanted stars ----------
  vec3 gta(vec2 uv, float t){
    vec2 p = uv + vec2(0.0, t * 0.12);
    vec2 cell = fract(p * 4.0);
    vec2 id = floor(p * 4.0);
    float road = clamp(step(cell.x, 0.24) + step(0.76, cell.x) + step(cell.y, 0.24) + step(0.76, cell.y), 0.0, 1.0);
    vec3 bcol = 0.14 + 0.16 * vec3(hash(id), hash(id + 3.1), hash(id + 7.7));
    vec3 c = mix(bcol, vec3(0.13, 0.13, 0.15), road);
    c += vec3(0.9, 0.85, 0.3) * road * step(0.6, fract(p.y * 34.0)) * step(abs(cell.x - 0.5), 0.02) * 0.5;
    c += vec3(0.9, 0.85, 0.3) * road * step(0.6, fract(p.x * 34.0)) * step(abs(cell.y - 0.5), 0.02) * 0.5;
    // player car
    c = mix(c, vec3(0.95, 0.75, 0.1), rect(uv, vec2(0.5, 0.42), vec2(0.028, 0.05)));
    c = mix(c, vec3(0.05), rect(uv, vec2(0.5, 0.42), vec2(0.018, 0.02)));
    // wanted stars
    c += vec3(1.0, 0.9, 0.2) * circ(uv, vec2(0.8, 0.92), 0.02);
    c += vec3(1.0, 0.9, 0.2) * circ(uv, vec2(0.86, 0.92), 0.02);
    c += vec3(0.35) * circ(uv, vec2(0.92, 0.92), 0.02);
    return c;
  }

  // ---------- 4 Cricket: top-down oval + pitch ----------
  vec3 cricket(vec2 uv, float t){
    vec3 c = mix(vec3(0.10, 0.40, 0.15), vec3(0.08, 0.34, 0.12), step(0.5, fract(uv.x * 8.0)));
    vec2 q = (uv - 0.5) / vec2(0.47, 0.42);
    c = mix(vec3(0.04, 0.16, 0.07), c, step(length(q), 1.0));
    c = mix(c, vec3(1.0), step(abs(length(q) - 1.0), 0.012));       // boundary
    c = mix(c, vec3(0.72, 0.6, 0.42), rect(uv, vec2(0.5, 0.5), vec2(0.035, 0.17))); // pitch
    c = mix(c, vec3(1.0), rect(uv, vec2(0.5, 0.34), vec2(0.05, 0.004)));  // creases
    c = mix(c, vec3(1.0), rect(uv, vec2(0.5, 0.66), vec2(0.05, 0.004)));
    c = mix(c, vec3(0.1, 0.2, 0.9), circ(uv, vec2(0.5, 0.36), 0.018));  // batsman
    c = mix(c, vec3(0.9, 0.1, 0.1), circ(uv, vec2(0.5, 0.63), 0.018));  // bowler
    float by = fract(t * 0.4);
    c = mix(c, vec3(0.9, 0.1, 0.05), circ(uv, vec2(0.5, 0.63 - by * 0.26), 0.012)); // ball
    c = mix(c, vec3(0.1, 0.2, 0.9), circ(uv, vec2(0.3, 0.7), 0.014));   // fielders
    c = mix(c, vec3(0.1, 0.2, 0.9), circ(uv, vec2(0.72, 0.3), 0.014));
    c = mix(c, vec3(0.1, 0.2, 0.9), circ(uv, vec2(0.7, 0.72), 0.014));
    return c;
  }

  // ---------- 5 WWE: wrestling ring ----------
  vec3 wwe(vec2 uv, float t){
    vec3 c = vec3(0.02, 0.0, 0.05);
    c += step(0.965, hash(uv * vec2(50.0, 30.0))) * step(0.66, uv.y) * vec3(0.3, 0.3, 0.42);
    c = mix(c, vec3(0.10, 0.18, 0.5), rect(uv, vec2(0.5, 0.4), vec2(0.34, 0.22)));   // mat
    c = mix(c, vec3(0.85, 0.12, 0.12), circ(uv, vec2(0.5, 0.4), 0.07));              // logo
    c = mix(c, vec3(0.9, 0.9, 0.95), rect(uv, vec2(0.5, 0.52), vec2(0.35, 0.006)));  // ropes
    c = mix(c, vec3(0.9, 0.2, 0.2), rect(uv, vec2(0.5, 0.57), vec2(0.35, 0.006)));
    c = mix(c, vec3(0.9, 0.9, 0.95), rect(uv, vec2(0.5, 0.62), vec2(0.35, 0.006)));
    c = mix(c, vec3(0.85, 0.7, 0.1), rect(uv, vec2(0.15, 0.57), vec2(0.013, 0.09))); // posts
    c = mix(c, vec3(0.85, 0.7, 0.1), rect(uv, vec2(0.85, 0.57), vec2(0.013, 0.09)));
    float g = sin(t * 2.5) * 0.03;
    vec2 w1 = vec2(0.42 + g, 0.4);
    c = mix(c, vec3(0.9, 0.3, 0.2), rect(uv, w1 + vec2(0.0, 0.05), vec2(0.032, 0.07)) + circ(uv, w1 + vec2(0.0, 0.14), 0.03));
    vec2 w2 = vec2(0.58 - g, 0.4);
    c = mix(c, vec3(0.2, 0.45, 0.9), rect(uv, w2 + vec2(0.0, 0.05), vec2(0.032, 0.07)) + circ(uv, w2 + vec2(0.0, 0.14), 0.03));
    return c;
  }

  void main(){
    vec2 uv = vUv;
    vec3 col;
    if (uVariant == 0) col = fifa(uv, uTime);
    else if (uVariant == 1) col = mortalk(uv, uTime);
    else if (uVariant == 2) col = race(uv, uTime);
    else if (uVariant == 3) col = gta(uv, uTime);
    else if (uVariant == 4) col = cricket(uv, uTime);
    else col = wwe(uv, uTime);

    col *= 0.84 + 0.16 * sin(uv.y * 190.0);                 // CRT scanlines
    col *= smoothstep(1.3, 0.35, distance(uv, vec2(0.5)));  // screen vignette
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
      <shaderMaterial ref={mat} vertexShader={VERT} fragmentShader={FRAG} uniforms={uniforms} toneMapped={false} />
    </mesh>
  );
}
