import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

// A small kit of stylised, neon-lit 3D objects — one per feature. Each is a
// self-contained group; the FeatureStage wrapper handles framing, lights,
// auto-rotate and pointer tilt.

const BODY = "#232049";

// ------------------------------------------------------------- Controller
export function Controller() {
  const btns: [number, number, string][] = [
    [0, 0.16, "#22d3ee"],
    [0.16, 0, "#e879f9"],
    [0, -0.16, "#34d399"],
    [-0.16, 0, "#818cf8"],
  ];
  return (
    <group scale={1.05} rotation={[0.18, 0, 0]}>
      <RoundedBox args={[2.0, 0.55, 1.05]} radius={0.26} smoothness={4}>
        <meshStandardMaterial color={BODY} metalness={0.55} roughness={0.32} />
      </RoundedBox>

      {/* grips */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.82, -0.34, 0.12]} rotation={[0.35, s * 0.3, s * 0.32]}>
          <capsuleGeometry args={[0.26, 0.42, 8, 16]} />
          <meshStandardMaterial color={BODY} metalness={0.55} roughness={0.32} />
        </mesh>
      ))}

      {/* light bar */}
      <mesh position={[0, 0.3, 0.36]}>
        <boxGeometry args={[0.55, 0.035, 0.12]} />
        <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={3} toneMapped={false} />
      </mesh>

      {/* d-pad */}
      <group position={[-0.55, 0.3, 0.26]}>
        <mesh>
          <boxGeometry args={[0.34, 0.1, 0.1]} />
          <meshStandardMaterial color="#0c0b1c" metalness={0.4} roughness={0.5} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.1, 0.34, 0.1]} />
          <meshStandardMaterial color="#0c0b1c" metalness={0.4} roughness={0.5} />
        </mesh>
      </group>

      {/* face buttons */}
      <group position={[0.55, 0.3, 0.26]}>
        {btns.map(([x, y, c], i) => (
          <mesh key={i} position={[x, y, 0]}>
            <sphereGeometry args={[0.075, 20, 20]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={2.4} toneMapped={false} />
          </mesh>
        ))}
      </group>

      {/* thumbsticks */}
      {[-0.24, 0.24].map((x) => (
        <group key={x} position={[x, 0.18, 0.18]}>
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.13, 0.15, 0.12, 20]} />
            <meshStandardMaterial color="#0c0b1c" metalness={0.4} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.14, 0]}>
            <sphereGeometry args={[0.12, 20, 20]} />
            <meshStandardMaterial color="#232049" metalness={0.5} roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// -------------------------------------------------------------- CoffeeCup
function Steam() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.children.forEach((c, i) => {
      const t = s.clock.elapsedTime + i * 1.3;
      c.position.y = 0.6 + ((t * 0.4) % 1.2);
      c.position.x = Math.sin(t * 1.6) * 0.12;
      const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
      m.opacity = 0.5 * (1 - ((t * 0.4) % 1.2) / 1.2);
    });
  });
  return (
    <group ref={ref}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.4} transparent opacity={0.4} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

export function CoffeeCup() {
  return (
    <group scale={1.1} position={[0, 0.05, 0]}>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.62, 0.46, 1.0, 40, 1, false]} />
        <meshStandardMaterial color="#e7e5f2" metalness={0.15} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      {/* coffee surface */}
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.04, 40]} />
        <meshStandardMaterial color="#3a220f" emissive="#7c3a12" emissiveIntensity={0.7} />
      </mesh>
      {/* rim */}
      <mesh position={[0, 0.45, 0]}>
        <torusGeometry args={[0.6, 0.035, 12, 40]} />
        <meshStandardMaterial color="#e7e5f2" metalness={0.2} roughness={0.35} />
      </mesh>
      {/* side handle (loop half-embedded in the right of the cup) */}
      <mesh position={[0.6, 0.04, 0]} rotation={[0, 0, -0.15]}>
        <torusGeometry args={[0.25, 0.058, 16, 32]} />
        <meshStandardMaterial color="#e7e5f2" metalness={0.15} roughness={0.35} />
      </mesh>
      {/* saucer */}
      <mesh position={[0, -0.62, 0]}>
        <cylinderGeometry args={[0.92, 0.92, 0.06, 48]} />
        <meshStandardMaterial color="#d7d5e6" metalness={0.15} roughness={0.4} />
      </mesh>
      {/* horizontal neon halo on the ground */}
      <mesh position={[0, -0.63, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.98, 0.016, 10, 64]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={2.6} toneMapped={false} />
      </mesh>
      <Steam />
    </group>
  );
}

// ------------------------------------------------------------ LoyaltyCard
export function LoyaltyCard() {
  return (
    <group scale={1.05} rotation={[0.12, 0, -0.06]}>
      <RoundedBox args={[2.0, 1.26, 0.07]} radius={0.13} smoothness={4}>
        <meshStandardMaterial color="#6d28d9" emissive="#4c1d95" emissiveIntensity={0.55} metalness={0.7} roughness={0.22} />
      </RoundedBox>
      {/* holo stripe */}
      <mesh position={[0, -0.1, 0.04]} rotation={[0, 0, -0.35]}>
        <planeGeometry args={[2.6, 0.28]} />
        <meshStandardMaterial color="#e879f9" emissive="#e879f9" emissiveIntensity={0.9} transparent opacity={0.25} toneMapped={false} />
      </mesh>
      {/* chip */}
      <mesh position={[-0.62, 0.28, 0.05]}>
        <boxGeometry args={[0.3, 0.24, 0.03]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1.3} metalness={0.8} roughness={0.3} toneMapped={false} />
      </mesh>
      {/* B monogram hint */}
      <mesh position={[0.62, 0.34, 0.05]}>
        <boxGeometry args={[0.26, 0.26, 0.02]} />
        <meshStandardMaterial color="#818cf8" emissive="#6366f1" emissiveIntensity={1.6} toneMapped={false} />
      </mesh>
      {/* loyalty stamps */}
      {[-0.55, -0.28, -0.01, 0.26, 0.53].map((x, i) => (
        <mesh key={x} position={[x, -0.36, 0.05]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial
            color={i < 3 ? "#34d399" : "#2a2650"}
            emissive={i < 3 ? "#34d399" : "#000000"}
            emissiveIntensity={i < 3 ? 2.4 : 0}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

// -------------------------------------------------------------- ChatPhone
function Bubble({ position, scale = 1, color }: { position: [number, number, number]; scale?: number; color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current) ref.current.position.y = position[1] + Math.sin(s.clock.elapsedTime * 1.5 + position[0] * 3) * 0.05;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <RoundedBox args={[0.62, 0.3, 0.08]} radius={0.1} smoothness={3}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} toneMapped={false} />
      </RoundedBox>
    </group>
  );
}

export function ChatPhone() {
  return (
    <group scale={1.0} rotation={[0.05, -0.15, 0]}>
      <RoundedBox args={[1.15, 2.15, 0.13]} radius={0.18} smoothness={4}>
        <meshStandardMaterial color="#1b2947" metalness={0.55} roughness={0.28} />
      </RoundedBox>
      {/* screen */}
      <mesh position={[0, 0.05, 0.08]}>
        <planeGeometry args={[0.98, 1.9]} />
        <meshStandardMaterial color="#042f2a" emissive="#065f46" emissiveIntensity={0.55} toneMapped={false} />
      </mesh>
      {/* on-screen bubbles */}
      <Bubble position={[-0.12, 0.55, 0.11]} scale={0.72} color="#0f766e" />
      <Bubble position={[0.16, 0.2, 0.11]} scale={0.72} color="#059669" />
      {/* floating bubble popping out */}
      <Bubble position={[0.75, 0.7, 0.4]} scale={0.9} color="#34d399" />
      <Bubble position={[-0.7, -0.4, 0.35]} scale={0.7} color="#22d3ee" />
    </group>
  );
}

// ------------------------------------------------------------ BarChart3D
export function BarChart3D() {
  const group = useRef<THREE.Group>(null);
  const heights = [0.5, 0.75, 0.55, 1.0, 0.85, 1.25];
  const colA = new THREE.Color("#6366f1");
  const colB = new THREE.Color("#e879f9");

  useFrame((s) => {
    if (!group.current) return;
    group.current.children.forEach((c, i) => {
      if (c.name !== "bar") return;
      const base = heights[i] ?? 0.6;
      const h = base * (0.75 + 0.25 * (0.5 + 0.5 * Math.sin(s.clock.elapsedTime * 1.6 + i * 0.7)));
      c.scale.y = h;
      c.position.y = h / 2;
    });
  });

  return (
    <group ref={group} scale={1.0} position={[0, -0.55, 0]}>
      {/* platform */}
      <mesh position={[0, -0.08, 0]} name="base">
        <boxGeometry args={[2.5, 0.12, 1.0]} />
        <meshStandardMaterial color="#15132b" metalness={0.5} roughness={0.4} />
      </mesh>
      {heights.map((h, i) => {
        const x = (i - (heights.length - 1) / 2) * 0.38;
        const col = colA.clone().lerp(colB, i / (heights.length - 1));
        return (
          <mesh key={i} name="bar" position={[x, h / 2, 0]} scale={[1, h, 1]}>
            <boxGeometry args={[0.26, 1, 0.26]} />
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={1.4}
              metalness={0.3}
              roughness={0.3}
              toneMapped={false}
            />
          </mesh>
        );
      })}
      {/* trend arrow */}
      <mesh position={[1.15, 1.15, 0]} rotation={[0, 0, -0.9]}>
        <coneGeometry args={[0.12, 0.28, 16]} />
        <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={2.6} toneMapped={false} />
      </mesh>
    </group>
  );
}
