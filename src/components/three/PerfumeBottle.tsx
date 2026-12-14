"use client";

import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";

/**
 * SCENTORA signature flacon — V5.1: one procedural master model built
 * from constructed geometry, not stacked primitives.
 *
 * Construction (all dimensions in scene units, body centred on origin):
 *   - outer glass shell: ExtrudeGeometry of a rounded rectangle
 *     (1.12 × 2.00, r 0.06) with a 0.03 bevel on all edges → a slab
 *     1.18 wide × 2.06 tall × 0.62 deep with soft realistic edges;
 *   - inner cavity: a second, smaller extrusion rendered BackSide, so
 *     through clear glass the camera sees the shaded INSIDE of the far
 *     wall — the hollow read;
 *   - liquid: its own extrusion with per-corner radii (soft top
 *     transition, tighter bottom corners), narrower than the cavity on
 *     every side so real clearance is visible;
 *   - meniscus: an inset, darker extrusion at the liquid surface;
 *   - shoulder: a smooth LatheGeometry profile (elliptically scaled)
 *     instead of a flat frustum;
 *   - collar, pump, dip tube and a brushed-gold cap complete the neck.
 *
 * The label is a canvas-textured plane on the EXTERIOR front face —
 * real typography, one label, never refracted.
 *
 * Glass strategy — two variants, switchable at `?glass=a|b`:
 *   A  alpha-blend shell (cheapest) around the same hollow interior;
 *   B  physical transmission + thin-wall thickness + attenuation
 *      (three's built-in transmission pass; `opacity` stays 1 per the
 *      MeshPhysicalMaterial contract). All inner geometry is OPAQUE in
 *      both variants: the transmission sampler buffer contains only
 *      opaque objects, so alpha-blended inner parts would vanish.
 *
 * Geometries are created once per mount and disposed on unmount.
 */

const GOLD = "#C9A55C";
const GOLD_DEEP = "#7A5A18";
const INK = "#2A1A12";
const PAPER = "#FAF4E8";

export type GlassVariant = "a" | "b";

/** Rounded rectangle with independent top/bottom corner radii. */
function roundedRectShape(w: number, h: number, rTop: number, rBottom: number): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw + rBottom, -hh);
  s.lineTo(hw - rBottom, -hh);
  s.absarc(hw - rBottom, -hh + rBottom, rBottom, -Math.PI / 2, 0, false);
  s.lineTo(hw, hh - rTop);
  s.absarc(hw - rTop, hh - rTop, rTop, 0, Math.PI / 2, false);
  s.lineTo(-hw + rTop, hh);
  s.absarc(-hw + rTop, hh - rTop, rTop, Math.PI / 2, Math.PI, false);
  s.lineTo(-hw, -hh + rBottom);
  s.absarc(-hw + rBottom, -hh + rBottom, rBottom, Math.PI, Math.PI * 1.5, false);
  s.closePath();
  return s;
}

/** Manual letterspacing for canvas text (ctx.letterSpacing is not universal). */
function drawTracked(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  tracking: number,
) {
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((sum, w) => sum + w, 0) + tracking * (chars.length - 1);
  let x = centerX - total / 2;
  chars.forEach((c, i) => {
    ctx.fillText(c, x, y);
    x += widths[i] + tracking;
  });
}

/**
 * Label artwork on opaque cream paper — one printed label: double
 * hairline frame, wordmark, concentration, rule.
 */
function paintLabel(fontFamily: string): HTMLCanvasElement {
  const width = 1024;
  const height = 824;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 6;
  ctx.strokeRect(52, 56, width - 104, height - 112);
  ctx.lineWidth = 2;
  ctx.strokeRect(80, 84, width - 160, height - 168);

  ctx.textBaseline = "middle";
  ctx.fillStyle = INK;
  ctx.font = `500 104px ${fontFamily}`;
  drawTracked(ctx, "SCENTORA", width / 2, 320, 28);

  ctx.fillStyle = GOLD_DEEP;
  ctx.font = `400 38px ${fontFamily}`;
  drawTracked(ctx, "EAU DE PARFUM", width / 2, 432, 14);

  ctx.strokeStyle = GOLD_DEEP;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 70, 500);
  ctx.lineTo(width / 2 + 70, 500);
  ctx.stroke();

  return canvas;
}

/** Constructed geometries, created once and shared by all glass pieces. */
function useBottleGeometry() {
  return useMemo(() => {
    const body = new THREE.ExtrudeGeometry(roundedRectShape(1.12, 2.0, 0.06, 0.06), {
      depth: 0.56,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
      curveSegments: 16,
    });
    body.center();

    const cavity = new THREE.ExtrudeGeometry(roundedRectShape(1.0, 1.59, 0.05, 0.05), {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
      curveSegments: 12,
    });
    cavity.center();

    const liquid = new THREE.ExtrudeGeometry(roundedRectShape(0.94, 1.21, 0.085, 0.035), {
      depth: 0.4,
      bevelEnabled: false,
      curveSegments: 16,
    });
    liquid.center();

    const meniscus = new THREE.ExtrudeGeometry(roundedRectShape(0.9, 0.03, 0.015, 0.015), {
      depth: 0.38,
      bevelEnabled: false,
      curveSegments: 10,
    });
    meniscus.center();

    const shoulder = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.5, 0),
        new THREE.Vector2(0.46, 0.035),
        new THREE.Vector2(0.38, 0.08),
        new THREE.Vector2(0.27, 0.125),
        new THREE.Vector2(0.195, 0.165),
        new THREE.Vector2(0.16, 0.2),
        new THREE.Vector2(0.155, 0.22),
      ],
      40,
    );
    shoulder.scale(1, 1, 0.72);

    return { body, cavity, liquid, meniscus, shoulder };
  }, []);
}

/** Glass recipe for the neck pieces (mirrors the body material). */
function NeckGlass({ variant }: { variant: GlassVariant }) {
  return variant === "b" ? (
    <meshPhysicalMaterial
      color="#FFFFFF"
      transmission={1}
      thickness={0.2}
      ior={1.45}
      roughness={0.015}
      metalness={0}
      attenuationColor="#F0D9A6"
      attenuationDistance={2.2}
      clearcoat={1}
      clearcoatRoughness={0.03}
      envMapIntensity={0.32}
      specularIntensity={0.55}
    />
  ) : (
    <meshPhysicalMaterial
      color="#F8F4EC"
      roughness={0.04}
      metalness={0}
      transparent
      opacity={0.24}
      clearcoat={1}
      clearcoatRoughness={0.06}
      ior={1.5}
      envMapIntensity={2}
      depthWrite={false}
    />
  );
}

/** Shared metalwork and pump: collar, ring, ivory pump housing, dip tube. */
function Metalwork() {
  return (
    <group>
      {/* gold collar */}
      <mesh position={[0, 1.405, 0]}>
        <cylinderGeometry args={[0.146, 0.156, 0.09, 40]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.2} envMapIntensity={1.3} />
      </mesh>
      {/* neck ring where glass meets metal */}
      <mesh position={[0, 1.36, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.15, 0.01, 12, 48]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.26} />
      </mesh>
      {/* ivory pump housing under the cap */}
      <mesh position={[0, 1.495, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.09, 32]} />
        <meshStandardMaterial color="#EFE6D2" roughness={0.5} metalness={0} />
      </mesh>
      {/* dip tube reaching into the liquid */}
      <mesh position={[0.07, 0.45, 0.012]} rotation={[0, 0, 0.025]}>
        <cylinderGeometry args={[0.012, 0.012, 2.0, 12]} />
        <meshStandardMaterial color="#EFE6D2" roughness={0.35} />
      </mesh>
    </group>
  );
}

export default function PerfumeBottle({
  variant = "a",
  liquidColor = "#C08A26",
}: {
  variant?: GlassVariant;
  liquidColor?: string;
}) {
  const surfaceColor = useMemo(
    () => "#" + new THREE.Color(liquidColor).multiplyScalar(0.78).getHexString(),
    [liquidColor],
  );
  // Re-paint the label once webfonts are ready so it uses Playfair Display.
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) setFontsReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  const labelTexture = useMemo(() => {
    const canvas = paintLabel(
      fontsReady ? '"Playfair Display", Georgia, serif' : "Georgia, serif",
    );
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }, [fontsReady]);

  const geo = useBottleGeometry();

  // Dispose every constructed geometry and the label texture on unmount.
  useEffect(() => {
    return () => {
      Object.values(geo).forEach((g) => g.dispose());
    };
  }, [geo]);
  useEffect(() => () => labelTexture.dispose(), [labelTexture]);

  const isB = variant === "b";

  return (
    <group>
      {/* inner cavity wall — opaque BackSide shell, deliberately shaded.
              Through the clear headspace the camera sees the inside of the
              back wall, which is what makes the bottle read hollow. */}
      <mesh geometry={geo.cavity} position={[0, -0.09, 0]}>
        <meshStandardMaterial
          color="#3A2A1C"
          roughness={0.5}
          metalness={0}
          envMapIntensity={1.05}
          side={THREE.BackSide}
        />
      </mesh>

      {/* fragrance liquid — shaped volume with a soft rounded top
              transition, visible clearance from every wall, opaque so it
              renders into the transmission buffer for variant B. */}
      <mesh geometry={geo.liquid} position={[0, -0.295, 0]}>
        <meshPhysicalMaterial
          color={liquidColor}
          roughness={0.19}
          metalness={0}
          clearcoat={0.55}
          clearcoatRoughness={0.22}
          envMapIntensity={0.7}
        />
      </mesh>
      {/* liquid surface — inset, darker, matches the liquid profile */}
      <mesh geometry={geo.meniscus} position={[0, 0.295, 0]}>
        <meshPhysicalMaterial color={surfaceColor} roughness={0.1} metalness={0} clearcoat={0.6} />
      </mesh>

      {/* paper label on the exterior front face — one label, no refraction */}
      <mesh position={[0, -0.05, 0.314]}>
        <planeGeometry args={[0.62, 0.5]} />
        <meshStandardMaterial map={labelTexture} roughness={0.55} metalness={0} envMapIntensity={1.6} />
      </mesh>

      {/* glass body — constructed extrusion with real bevels on every edge */}
      <mesh geometry={geo.body}>
        {isB ? (
          <meshPhysicalMaterial
            color="#FFFFFF"
            transmission={1}
            thickness={0.35}
            ior={1.45}
            roughness={0.015}
            metalness={0}
            attenuationColor="#D9B46A"
            attenuationDistance={1.1}
            clearcoat={1}
            clearcoatRoughness={0.03}
            envMapIntensity={0.32}
            specularIntensity={0.55}
          />
        ) : (
          <meshPhysicalMaterial
            color="#FFF8EA"
            roughness={0.02}
            metalness={0}
            transparent
            opacity={0.2}
            clearcoat={1}
            clearcoatRoughness={0.03}
            ior={1.5}
            envMapIntensity={3.4}
            depthWrite={false}
          />
        )}
      </mesh>

      {/* smooth curved shoulder into the neck (elliptically scaled lathe) */}
      <mesh geometry={geo.shoulder} position={[0, 1.03, 0]}>
        <NeckGlass variant={variant} />
      </mesh>
      {/* short glass neck */}
      <mesh position={[0, 1.31, 0]}>
        <cylinderGeometry args={[0.15, 0.155, 0.12, 40]} />
        <NeckGlass variant={variant} />
      </mesh>

      <Metalwork />

      {/* refined brushed-gold cap: slim taper with soft vertical facets,
              a dark base lip and a clean top disc, ~14% of total height */}
      <mesh position={[0, 1.545, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.18, 0.009, 10, 40]} />
        <meshStandardMaterial color={GOLD_DEEP} metalness={1} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.75, 0]}>
        <cylinderGeometry args={[0.178, 0.188, 0.42, 24]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={1}
          roughness={0.38}
          envMapIntensity={1.15}
          flatShading
        />
      </mesh>
      <mesh position={[0, 1.955, 0]}>
        <cylinderGeometry args={[0.178, 0.178, 0.014, 24]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} envMapIntensity={1.2} flatShading />
      </mesh>
    </group>
  );
}
