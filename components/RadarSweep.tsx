"use client";
// Three.js / React Three Fiber: animated radar sweep over the existing logo mark.
// Same logo, same size/position — only the sweep line moves.
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
function Sweep() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z -= delta * 0.9; });
  return (
    <mesh ref={ref} position={[0, -0.55, 0]}>
      <planeGeometry args={[0.07, 1.15]} />
      <meshBasicMaterial color="#19d3e6" transparent opacity={0.85} />
    </mesh>
  );
}
export default function RadarSweep() {
  const [active, setActive] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setActive(!mq.matches && !document.hidden);
    update();
    mq.addEventListener?.("change", update);
    document.addEventListener("visibilitychange", update);
    return () => { mq.removeEventListener?.("change", update); document.removeEventListener("visibilitychange", update); };
  }, []);
  if (!active) return null;
  return (
    <span aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <Canvas dpr={[1, 1.5]} orthographic camera={{ zoom: 22, position: [0, 0, 5] }} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} style={{ background: "transparent" }}>
        <Sweep />
      </Canvas>
    </span>
  );
}
