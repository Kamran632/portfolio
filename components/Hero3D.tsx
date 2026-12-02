"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

const N = 6;
const GAP = 0.85;

function Structure() {
  const cubes = useRef<THREE.InstancedMesh>(null!);
  const core = useRef<THREE.Mesh>(null!);
  const group = useRef<THREE.Group>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const { viewport } = useThree();
  const targetX = viewport.width > 9 ? 2.8 : 0;

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime;
    let i = 0;
    for (let x = 0; x < N; x++)
      for (let y = 0; y < N; y++)
        for (let z = 0; z < N; z++) {
          const wave = (Math.sin(t * 1.3 + x * 0.8 + y * 0.6 + z * 0.9) + 1) / 2;
          dummy.position.set((x - (N - 1) / 2) * GAP, (y - (N - 1) / 2) * GAP, (z - (N - 1) / 2) * GAP);
          dummy.scale.setScalar(0.1 + wave * 0.32);
          dummy.updateMatrix();
          cubes.current.setMatrixAt(i++, dummy.matrix);
        }
    cubes.current.instanceMatrix.needsUpdate = true;
    core.current.rotation.x = t * 0.6;
    core.current.rotation.y = t * 0.4;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, t * 0.12 + pointer.x * 0.9, 0.06);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, 0.35 - pointer.y * 0.5, 0.06);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.05);
  });

  return (
    <group ref={group}>
      <instancedMesh ref={cubes} args={[undefined, undefined, N ** 3]}>
        <boxGeometry />
        <meshStandardMaterial color="#38e8ff" emissive="#0b5d80" metalness={0.7} roughness={0.2} />
      </instancedMesh>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshBasicMaterial color="#ff3d8b" wireframe />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 9], fov: 45 }} dpr={[1, 1.75]} aria-hidden>
      <ambientLight intensity={0.4} />
      <pointLight position={[6, 5, 6]} intensity={90} color="#38e8ff" />
      <pointLight position={[-6, -4, 4]} intensity={80} color="#ff3d8b" />
      <Structure />
      <Stars radius={60} depth={40} count={2200} factor={3} fade speed={0.8} />
    </Canvas>
  );
}
