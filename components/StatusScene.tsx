"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";

export type SceneKind = "code" | "soon" | "expired";

function Lock() {
  const g = useRef<THREE.Group>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, Math.sin(t * 0.6) * 0.5 + pointer.x * 0.8, 0.06);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -pointer.y * 0.4, 0.06);
    ring.current.rotation.z = t * 0.5;
  });
  return (
    <group ref={g}>
      <mesh position={[0, -0.3, 0]}>
        <boxGeometry args={[1.8, 1.4, 0.7]} />
        <meshStandardMaterial color="#38e8ff" emissive="#0b5d80" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <torusGeometry args={[0.6, 0.14, 24, 64, Math.PI]} />
        <meshStandardMaterial color="#ff3d8b" emissive="#5a1032" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.15, 0.36]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.06, 24]} />
        <meshBasicMaterial color="#060816" />
      </mesh>
      <mesh position={[0, -0.45, 0.36]}>
        <boxGeometry args={[0.1, 0.35, 0.06]} />
        <meshBasicMaterial color="#060816" />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[1.8, 0.015, 8, 140]} />
        <meshBasicMaterial color="#ff3d8b" />
      </mesh>
    </group>
  );
}

function Globe({ color }: { color: string }) {
  const g = useRef<THREE.Group>(null!);
  const pulse = useRef<THREE.Mesh>(null!);
  const pulseMat = useRef<THREE.MeshBasicMaterial>(null!);
  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime;
    g.current.rotation.y = t * 0.35 + pointer.x * 0.6;
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, 0.3 - pointer.y * 0.4, 0.06);
    const k = (t % 2.4) / 2.4;
    pulse.current.scale.setScalar(1 + k * 1.1);
    pulseMat.current.opacity = 0.7 * (1 - k);
  });
  return (
    <group>
      <group ref={g}>
        <mesh>
          <sphereGeometry args={[1.25, 24, 18]} />
          <meshBasicMaterial color={color} wireframe />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.1, 32, 24]} />
          <meshStandardMaterial color="#0e1330" emissive={color} emissiveIntensity={0.15} metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh rotation={[Math.PI / 2.3, 0, 0]}>
          <torusGeometry args={[1.65, 0.02, 8, 140]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>
      <mesh ref={pulse} rotation={[0, 0, 0]}>
        <ringGeometry args={[1.3, 1.34, 96]} />
        <meshBasicMaterial ref={pulseMat} color={color} transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function StatusScene({ kind }: { kind: SceneKind }) {
  return (
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.75]} aria-hidden>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 4, 5]} intensity={70} color="#38e8ff" />
      <pointLight position={[-5, -3, 4]} intensity={60} color="#ff3d8b" />
      <Float speed={2} rotationIntensity={0.25} floatIntensity={0.8}>
        {kind === "code" ? <Lock /> : <Globe color={kind === "soon" ? "#38e8ff" : "#ff3d8b"} />}
      </Float>
      <Stars radius={50} depth={30} count={1500} factor={3} fade speed={0.8} />
    </Canvas>
  );
}
