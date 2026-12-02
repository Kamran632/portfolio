"use client";
import dynamic from "next/dynamic";
const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });
export default function Scene() {
  return <Hero3D />;
}
