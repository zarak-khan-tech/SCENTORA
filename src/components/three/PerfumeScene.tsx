"use client";

import type { ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, PresentationControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useMemo, useRef } from "react";
import PerfumeBottle, { type GlassVariant } from "./PerfumeBottle";

/**
 * Chosen after the measured A/B comparison (DECISIONS.md D-114).
 * Override at `?glass=a|b` to compare on any machine.
 */
export const DEFAULT_GLASS_VARIANT: GlassVariant = "a";

/** Soft champagne light pool under the bottle (procedural, no assets). */
function GroundGlow() {
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 128);
      g.addColorStop(0, "rgba(232,200,130,0.75)");
      g.addColorStop(0.35, "rgba(201,165,92,0.28)");
      g.addColorStop(1, "rgba(201,165,92,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh position={[0, -1.43, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[2.9, 2.9]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

/** Calm, luxury presentation motion (V4 brief §5):
 *  - the bottle oscillates ±17° around the front over ~29 s, so the
 *    label always reads — a designed cycle, not a spin;
 *  - gentle float and a whisper of tilt;
 *  - pointer parallax on fine-pointer devices only, exponentially
 *    damped so it never jitters.
 * Reduced motion holds one curated pose (no loop at all).
 */
function CalmMotion({
  children,
  reducedMotion,
  running,
}: {
  children: ReactNode;
  reducedMotion: boolean;
  running: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const parallax = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    if (reducedMotion || !running) return;

    const t = state.clock.elapsedTime;
    const damped = 1 - Math.exp(-delta * 3);

    // pointer parallax, fine pointers only
    const finePointer =
      typeof window !== "undefined" && window.matchMedia?.("(pointer: fine)").matches;
    const targetX = finePointer ? state.pointer.y * 0.05 : 0;
    const targetY = finePointer ? state.pointer.x * 0.12 : 0;
    parallax.current.x += (targetX - parallax.current.x) * damped;
    parallax.current.y += (targetY - parallax.current.y) * damped;

    g.rotation.y = 0.18 + Math.sin(t * 0.22) * 0.3 + parallax.current.y;
    g.rotation.x = parallax.current.x;
    g.rotation.z = Math.sin(t * 0.4) * 0.012;
    g.position.y = 0.18 + Math.sin(t * 0.55) * 0.035;
  });

  const staticPose = reducedMotion ? 0.15 : 0.18;
  return (
    <group ref={group} position={[0, 0.18, 0]} rotation={[0, staticPose, 0]}>
      {children}
    </group>
  );
}

/**
 * The 3D hero canvas. Local lights + a procedurally rendered studio
 * environment (no HDR downloads, D-106), device-pixel-ratio capped,
 * static contact shadow, and a frameloop the parent pauses when the
 * hero is scrolled out of view.
 *
 * Lighting follows real product-photography practice: two tall
 * softboxes camera-left/right give the glass its elongated vertical
 * highlight streaks, a wide top strip lifts the shoulders, a warm
 * champagne strip rims the back edge, and a quiet frontal fill keeps
 * the front face from going dead.
 */
export default function PerfumeScene({
  reducedMotion,
  running,
  liquidColor,
  interactive = false,
}: {
  reducedMotion: boolean;
  running: boolean;
  /** Perfume colour (product pages); defaults to the hero amber. */
  liquidColor?: string;
  /** Allow touch + mouse drag-to-rotate (product viewer). */
  interactive?: boolean;
}) {
  // ?glass=a|b lets the owner compare strategies on real hardware.
  const variant: GlassVariant =
    typeof window !== "undefined"
      ? (() => {
          const requested = new URLSearchParams(window.location.search).get("glass");
          return requested === "a" || requested === "b"
            ? requested
            : DEFAULT_GLASS_VARIANT;
        })()
      : DEFAULT_GLASS_VARIANT;

  const finePointer =
    typeof window !== "undefined" && window.matchMedia?.("(pointer: fine)").matches;

  return (
    <Canvas
      frameloop={running ? (reducedMotion ? "demand" : "always") : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.1, 9.4], fov: 26 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 5, 4]} intensity={0.9} color="#FFF1D6" />
      {/* burgundy back-light for cinematic colour contrast */}
      <pointLight position={[-4, 1, -3]} intensity={25} color="#8B2A47" />

      <PresentationControls
        global
        enabled={!reducedMotion && (interactive || !!finePointer)}
        snap
        speed={1.4}
        zoom={1}
        polar={[-0.15, 0.15]}
        azimuth={[-Math.PI / 1.5, Math.PI / 1.5]}
      >
        <group position={[0, -0.45, 0]} scale={0.95}>
          <CalmMotion reducedMotion={reducedMotion} running={running}>
            <PerfumeBottle variant={variant} liquidColor={liquidColor} />
          </CalmMotion>
        </group>
      </PresentationControls>

      <GroundGlow />

      {!reducedMotion && (
        <Sparkles
          count={45}
          scale={[4.2, 4.2, 2.5]}
          size={2.2}
          speed={0.25}
          opacity={0.7}
          color="#E8C98A"
        />
      )}

      {/* Studio reflections rendered locally — no external HDRI fetch (D-106).
              Product-photography contrast: a dark room with a few distinct
              bright softboxes, so the glass shows dark edges and long
              highlight streaks instead of a uniform white wash. */}
      <Environment resolution={256} frames={1}>
        {/* wide top softbox */}
        <Lightformer intensity={0.8} position={[0, 5, 0.5]} rotation-x={Math.PI / 2.4} scale={[5, 1, 1]} />
        {/* tall key softbox, camera-left — the long vertical highlight */}
        <Lightformer
          intensity={3.2}
          position={[-4.5, 1, 2]}
          rotation-y={Math.PI / 2.8}
          scale={[0.3, 5.5, 1]}
          color="#FFF6E6"
        />
        {/* tall fill softbox, camera-right — the softer second streak */}
        <Lightformer
          intensity={1.5}
          position={[4.5, 0.8, 2]}
          rotation-y={-Math.PI / 2.8}
          scale={[0.28, 5, 1]}
          color="#F4EDE1"
        />
        {/* quiet frontal fill */}
        <Lightformer intensity={0.04} position={[0, 0.4, 5]} scale={[5, 4, 1]} color="#FFF8EC" />
        {/* two tall near-frontal strips — the long highlights on the FRONT face */}
        <Lightformer
          intensity={0.65}
          position={[-1.6, 0.2, 4.6]}
          rotation-y={0.28}
          scale={[0.55, 2.8, 1]}
          color="#FFF9EE"
        />
        <Lightformer
          intensity={0.6}
          position={[2.1, 0, 4.6]}
          rotation-y={-0.32}
          scale={[0.4, 2.4, 1]}
          color="#FFF3E2"
        />
        {/* champagne back rim */}
        <Lightformer intensity={1.8} position={[0, 0.6, -5]} scale={[6, 0.9, 1]} color="#C9A55C" />
      </Environment>
    </Canvas>
  );
}
