import { useMemo } from "react";
import { useGLTF, Center } from "@react-three/drei";
import * as THREE from "three";

// Loads a GLB, normalises its (wildly varying) native units to a target stage
// size, optionally overrides material finish, and centres it. Shared by every
// real-model feature object.
export function GltfModel({
  url,
  target = 2.6,
  rotation = [0, 0, 0],
  metalness,
  roughness,
  envMapIntensity = 1,
}: {
  url: string;
  target?: number;
  rotation?: [number, number, number];
  metalness?: number;
  roughness?: number;
  envMapIntensity?: number;
}) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const s = scene.clone(true);
    const box = new THREE.Box3().setFromObject(s);
    const size = new THREE.Vector3();
    box.getSize(size);
    const k = target / (Math.max(size.x, size.y, size.z) || 1);
    s.scale.setScalar(k);
    s.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      if (m && "metalness" in m) {
        if (metalness != null) m.metalness = metalness;
        if (roughness != null) m.roughness = roughness;
        m.envMapIntensity = envMapIntensity;
      }
    });
    return s;
  }, [scene, target, metalness, roughness, envMapIntensity]);

  return (
    <Center rotation={rotation}>
      <primitive object={model} />
    </Center>
  );
}
