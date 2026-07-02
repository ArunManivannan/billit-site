import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// A TV "playing a game" — a procedural shader that renders five recognizable
// retro arcade games (racing, Space Invaders, Breakout, Tetris, endless runner),
// each with its own palette, so every station in the arcade shows real-looking
// gameplay. Fully self-contained: no textures, no video.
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
  uniform vec3 uB;

  float hash(vec2 p){ return fract(sin(dot(floor(p), vec2(127.1, 311.7))) * 43758.5453); }
  // filled axis-aligned rect: 1 inside
  float rect(vec2 uv, vec2 c, vec2 h){ vec2 d = abs(uv - c) - h; return step(max(d.x, d.y), 0.0); }
  float circ(vec2 uv, vec2 c, float r){ return smoothstep(r, r * 0.7, distance(uv, c)); }

  // ---- racing ----
  vec3 racing(vec2 uv, float t){
    vec3 c = vec3(0.05, 0.01, 0.12);
    // stars
    c += step(0.992, hash(uv * vec2(60.0, 34.0))) * step(0.55, uv.y) * vec3(0.7, 0.8, 1.0) * 0.6;
    float horizon = 0.52;
    // sun
    c += vec3(1.0, 0.35, 0.55) * smoothstep(0.16, 0.0, distance(uv, vec2(0.5, horizon))) * step(uv.y, horizon + 0.16) * 0.7;
    if (uv.y < horizon){
      float z = horizon - uv.y;
      float invz = 1.0 / (z + 0.04);
      float w = 0.03 + z * 1.5;
      float xc = uv.x - 0.5;
      float road = step(abs(xc), w);
      c = mix(c, vec3(0.10, 0.03, 0.18), road);
      c += uB * step(abs(abs(xc) - w), 0.012 + z * 0.02) * 1.4;          // neon edges
      c += vec3(1.0, 0.9, 0.3) * step(0.6, fract(invz * 0.22 - t * 2.5)) * step(abs(xc), w * 0.05); // dashes
      c += vec3(0.4, 0.06, 0.4) * step(0.92, fract(invz * 0.5 - t * 1.8)) * road * 0.5; // ground lines
    }
    // car
    c = mix(c, vec3(1.0, 0.15, 0.45), rect(uv, vec2(0.5, 0.12), vec2(0.075, 0.045)));
    c = mix(c, vec3(0.05, 0.02, 0.1), rect(uv, vec2(0.5, 0.14), vec2(0.05, 0.018)));
    c += vec3(1.0, 0.3, 0.1) * (rect(uv, vec2(0.44, 0.09), vec2(0.015, 0.012)) + rect(uv, vec2(0.56, 0.09), vec2(0.015, 0.012)));
    return c;
  }

  // ---- space invaders ----
  vec3 invaders(vec2 uv, float t){
    vec3 c = vec3(0.0, 0.02, 0.0);
    float shift = floor(sin(t * 0.8) * 3.0) / 42.0;
    float drop = floor(t * 0.5) / 70.0;
    vec2 blk = (uv - vec2(0.12, 0.48)) / vec2(0.76, 0.4);
    blk.x -= shift; blk.y += drop;
    if (blk.x > 0.0 && blk.x < 1.0 && blk.y > 0.0 && blk.y < 1.0){
      vec2 cell = fract(blk * vec2(6.0, 3.0));
      float frame = step(0.5, fract(t * 2.0));
      float body = rect(cell, vec2(0.5, 0.52), vec2(0.28, 0.18));
      float head = rect(cell, vec2(0.5, 0.74), vec2(0.16, 0.12));
      float legs = rect(cell, vec2(0.5, 0.28), vec2(0.30, 0.07)) * step(0.5, fract(cell.x * 3.0 + frame * 0.5));
      float inv = max(max(body, head), legs);
      float eyes = rect(cell, vec2(0.4, 0.58), vec2(0.05, 0.05)) + rect(cell, vec2(0.6, 0.58), vec2(0.05, 0.05));
      c += vec3(0.2, 1.0, 0.35) * inv;
      c -= vec3(0.2, 1.0, 0.35) * eyes * inv;
    }
    float px = 0.5 + sin(t * 1.2) * 0.28;
    c += vec3(0.3, 1.0, 0.4) * (rect(uv, vec2(px, 0.09), vec2(0.06, 0.02)) + rect(uv, vec2(px, 0.12), vec2(0.014, 0.03)));
    c += vec3(1.0, 1.0, 0.6) * rect(uv, vec2(px, 0.13 + fract(t * 1.5) * 0.55), vec2(0.006, 0.03));
    return c;
  }

  // ---- breakout ----
  vec3 breakout(vec2 uv, float t){
    vec3 c = vec3(0.02, 0.02, 0.06);
    if (uv.y > 0.6 && uv.y < 0.93){
      vec2 bg = uv * vec2(9.0, 6.0);
      vec2 bid = floor(bg); vec2 bc = fract(bg);
      float brick = step(0.06, bc.x) * step(bc.x, 0.94) * step(0.16, bc.y) * step(bc.y, 0.84);
      vec3 bcol = 0.55 + 0.45 * cos(vec3(0.0, 2.1, 4.2) + bid.y * 0.7);
      float alive = step(0.18, fract(hash(bid) + floor(t * 0.6) * 0.13));
      c = mix(c, bcol, brick * alive);
    }
    float px = 0.5 + sin(t * 1.4) * 0.32;
    c += vec3(0.95) * rect(uv, vec2(px, 0.07), vec2(0.08, 0.018));
    vec2 ball = vec2(0.5 + sin(t * 2.3) * 0.36, 0.27 + abs(sin(t * 3.1)) * 0.33);
    c += vec3(1.0, 0.85, 0.3) * circ(uv, ball, 0.022);
    return c;
  }

  // ---- tetris ----
  vec3 tetris(vec2 uv, float t){
    vec3 c = vec3(0.02, 0.0, 0.08);
    c += vec3(0.05, 0.02, 0.10) * step(0.92, max(fract(uv.x * 10.0), fract(uv.y * 14.0)));
    vec2 g = floor(uv * vec2(10.0, 14.0));
    vec2 cf = fract(uv * vec2(10.0, 14.0));
    float cell = step(0.09, cf.x) * step(cf.x, 0.91) * step(0.09, cf.y) * step(cf.y, 0.91);
    float stack = step(g.y, 4.0) * step(0.28, hash(g));
    vec3 sc = 0.5 + 0.5 * cos(vec3(0.0, 2.0, 4.0) + g.x * 0.6 + g.y * 0.5);
    c = mix(c, sc, stack * cell);
    float fy = floor(13.0 - fract(t * 0.35) * 9.0);
    vec2 rel = g - vec2(4.0, fy);
    float piece = step(0.0, rel.x) * step(rel.x, 1.0) * step(0.0, rel.y) * step(rel.y, 1.0);
    c = mix(c, vec3(0.2, 0.95, 1.0), piece * cell);
    return c;
  }

  // ---- endless runner ----
  vec3 runner(vec2 uv, float t){
    vec3 c = mix(vec3(0.20, 0.03, 0.26), vec3(0.02, 0.0, 0.08), uv.y);
    c += step(0.99, hash(uv * 40.0)) * step(0.4, uv.y) * 0.3;
    float h1 = 0.34 + 0.06 * sin(uv.x * 8.0 - t * 0.6);
    c = mix(vec3(0.12, 0.02, 0.18), c, step(h1, uv.y));
    float ground = 0.16;
    c = mix(vec3(0.03, 0.0, 0.06), c, step(ground, uv.y));
    c += vec3(0.95, 0.2, 0.95) * smoothstep(0.01, 0.0, abs(uv.y - ground));
    float sx = uv.x + t * 0.35;
    float o = step(0.86, fract(sx * 1.5)) * step(ground, uv.y) * step(uv.y, ground + 0.12);
    c = mix(c, vec3(0.1, 1.0, 0.5), o);
    float hop = abs(sin(t * 5.0)) * 0.14;
    c = mix(c, vec3(1.0, 0.85, 0.2), rect(uv, vec2(0.24, ground + 0.06 + hop), vec2(0.032, 0.05)));
    return c;
  }

  void main(){
    vec2 uv = vUv;
    vec3 col;
    if (uVariant == 0) col = racing(uv, uTime);
    else if (uVariant == 1) col = invaders(uv, uTime);
    else if (uVariant == 2) col = breakout(uv, uTime);
    else if (uVariant == 3) col = tetris(uv, uTime);
    else col = runner(uv, uTime);

    col *= 0.82 + 0.18 * sin(uv.y * 190.0);                 // CRT scanlines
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
