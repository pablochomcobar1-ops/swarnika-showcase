"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshRefractionMaterial, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import { BackSide, type Group, type Mesh } from "three";
import { brilliantGeometry } from "./brilliant-geometry";
import { onScrollActivity } from "@/components/motion/scroll-activity";

const GOLD = "#E3B868";

/** Scroll progress through the first screen (0 at top → 1 after one viewport). */
function heroProgress() {
  return Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
}

function Diamond() {
  const env = useThree((s) => s.scene.environment);
  const geometry = useMemo(() => brilliantGeometry(1), []);
  const group = useRef<Group>(null);
  const gem = useRef<Mesh>(null);
  const finePointer = useMemo(() => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches, []);

  useFrame((state, dt) => {
    const g = group.current, d = gem.current;
    if (!g || !d) return;
    const p = heroProgress();
    // Facet Turn: slow idle spin + half a turn as the hero scrolls away
    d.rotation.y += dt * 0.18;
    d.rotation.x = 0.16 + p * 0.5;
    // cursor lean (desktop only), eased
    const tx = finePointer ? state.pointer.y * -0.12 : 0;
    const ty = finePointer ? state.pointer.x * 0.18 : 0;
    g.rotation.x += (tx - g.rotation.x) * 0.06;
    g.rotation.y += (ty - g.rotation.y) * 0.06;
    g.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.03 - p * 0.4;
  });

  return (
    <group ref={group}>
      {env && (
        <mesh ref={gem} geometry={geometry} scale={1.05} rotation={[0.16, 0.35, -0.07]}>
          {/* ray-marched refraction: light bounces inside the stone; aberration gives the rainbow "fire" */}
          <MeshRefractionMaterial envMap={env} bounces={isPhone() ? 2 : 3} ior={2.42} fresnel={1} aberrationStrength={0.02} fastChroma toneMapped={false} />
        </mesh>
      )}
      <mesh position={[0, 0, -0.5]}>
        <torusGeometry args={[1.85, 0.028, 24, 256]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.16} envMapIntensity={2} />
      </mesh>
      <mesh position={[0, 0, -0.7]}>
        <torusGeometry args={[2.07, 0.012, 16, 256]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.22} envMapIntensity={2} />
      </mesh>
    </group>
  );
}

/** Pause rendering when the hero is off-screen or the tab is hidden. */
function useVisible(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && !document.hidden), { threshold: 0 });
    io.observe(el);
    const onVis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, [ref]);
  return visible;
}

/** Phones: pause the 3D render while the page is actively scrolling (resumes the moment it stops). */
function usePauseWhileScrolling() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return;
    return onScrollActivity(setPaused);
  }, []);
  return paused;
}

const isPhone = () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

export default function DiamondScene({ onReady, onFail }: { onReady: () => void; onFail: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const visible = useVisible(wrap);
  const paused = usePauseWhileScrolling();
  const [phone] = useState(isPhone);
  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={visible && !paused ? "always" : "never"}
        dpr={phone ? 1 : [1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.3, 7.4], fov: 32 }}
        onCreated={({ gl }) => {
          let failed = false;
          // if any shader fails on this device, keep the photoreal poster instead of a broken scene
          gl.debug.onShaderError = () => {
            failed = true;
            onFail();
          };
          requestAnimationFrame(() => requestAnimationFrame(() => !failed && onReady()));
        }}
      >
        {/* studio light tent, generated in code (no HDR download) */}
        <Environment resolution={256} frames={1}>
          {/* warm light-tent dome: the diamond's body reflects this, so it reads bright, not black */}
          <mesh scale={50}>
            <sphereGeometry args={[1, 32, 16]} />
            <meshBasicMaterial color="#4a3c31" side={BackSide} toneMapped={false} />
          </mesh>
          <Lightformer form="ring" intensity={10} color="#FFF4E2" position={[0, 0, 7]} scale={4} />
          <Lightformer intensity={10} color="#FFFFFF" position={[-5, 2, -3]} scale={[3, 6, 1]} />
          <Lightformer intensity={8} color="#FFFFFF" position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[8, 8, 1]} />
          <Lightformer intensity={12} color="#FFE1B5" position={[-4, 4, 3]} scale={[4, 3, 1]} />
          <Lightformer intensity={8} color="#FFF6EA" position={[0, 6, 1]} rotation-x={Math.PI / 2} scale={[8, 4, 1]} />
          <Lightformer intensity={14} color="#DFE7FF" position={[5, 1, -1]} scale={[1, 5, 1]} />
          <Lightformer intensity={5} color="#C9A04E" position={[0, -4, 3]} scale={[4, 2, 1]} />
          {["#ff5a5a", "#ffc15a", "#7dff9c", "#5ac8ff", "#a87dff"].map((c, i) => (
            <Lightformer key={c} intensity={18} color={c} position={[-2 + i, 2.5, 6]} scale={[0.15, 1.2, 1]} />
          ))}
        </Environment>
        <ambientLight intensity={0.2} />
        <Diamond />
        {/* Dust Drift: gold particles at three depths */}
        <Sparkles count={40} scale={[7, 5, 2]} position={[0, 0, -1.5]} size={2} speed={0.25} opacity={0.6} color="#F3D79A" />
        <Sparkles count={24} scale={[6, 4, 1.5]} position={[0, 0, 0]} size={3} speed={0.35} opacity={0.8} color="#F3D79A" />
        <Sparkles count={10} scale={[5, 4, 1]} position={[0, 0, 1.5]} size={5} speed={0.45} opacity={0.9} color="#FFE8B8" />
      </Canvas>
    </div>
  );
}
