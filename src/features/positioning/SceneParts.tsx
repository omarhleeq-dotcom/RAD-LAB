"use client";

import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { ChinPositionId } from "@/domain/simulation";
import type { Box } from "@/features/simulation/coords";
import { placePill, touches } from "./label-placement";
import { SCENE, STROKE, UNDER } from "./scene-style";
import { PhoneFrameLabelContext, frameLabelKey } from "./PhoneFrameLabels";

interface LabelProps {
  x: number;
  y: number;
  size: number;
  anchor?: "start" | "middle" | "end";
  fill?: string;
  children: string;
  /** Optional drawing-space slot for the measured pill. */
  bounds?: Box;
  /** Fit a reserved slot, e.g. between a field handle and the edge of the drawing. */
  fitSlot?: boolean;
  /** Preferred on-screen minimum for magnified or whole-detector bone captions. */
  minPx?: number;
  avoidControls?: boolean;
  aboveShade?: boolean;
  /** Wrap a long, centred caption in a narrow detector crop. */
  wrap?: boolean;
}

// Orientation components are shared by all families, including the phone
// strips. Only the desktop row needs a tighter slot near the top edge.
export const OrientationBand = createContext<Box | undefined>(undefined);

export const DetectorLabelContext = createContext<{
  captionLayer: SVGGElement | null;
  obstacles: readonly Box[];
  field: Box;
  viewport: Box;
  /** Space below the plate is available when the phone shows the entire detector. */
  captionBand?: Box;
} | null>(null);

/**
 * A scene label: fixed-direction (the SVG is `direction: ltr`) on a semi-opaque dark pill measured from the rendered text, so it
 * stays legible over any fill without a stroke halo (a halo smears Arabic letter joins). Before the first measurement (server
 * render) the text is drawn without the pill. Decorative to assistive tech: the drawing's text alternative carries the meaning
 * (callers wrap labels in an `aria-hidden` group where the label is not itself the accessible name).
 */
export function SceneLabel({ x, y, size, anchor = "start", fill = SCENE.label, children, bounds, fitSlot, minPx, avoidControls, wrap, aboveShade }: LabelProps) {
  const detector = useContext(DetectorLabelContext);
  const layer = aboveShade ? detector?.captionLayer : null;
  const band = useContext(OrientationBand);
  bounds ??= band;
  const rows = useContext(PhoneFrameLabelContext);
  const key = frameLabelKey(x, y, size, children);
  const position = rows?.positions[key];
  const words = wrap ? children.split(" ") : [];
  const split = Math.ceil(words.length / 2);
  const labelX = rows ? position?.x ?? 0 : x;
  const labelY = rows ? position?.y ?? 0 : y;
  const labelAnchor = rows ? "start" : anchor;
  const ref = useRef<SVGTextElement>(null);
  const [layout, setLayout] = useState<{ box: Box; dx: number; dy: number; font: number } | null>(null);
  const boundsX = bounds?.x, boundsY = bounds?.y, boundsWidth = bounds?.width, boundsHeight = bounds?.height;
  const avoid = avoidControls ? detector?.obstacles : undefined;
  useLayoutEffect(() => {
    let active = true;
    const text = ref.current;
    if (!text) return;
    const measure = () => {
      if (!active) return;
      const region = boundsX !== undefined && boundsY !== undefined && boundsWidth !== undefined && boundsHeight !== undefined
        ? { x: boundsX, y: boundsY, width: boundsWidth, height: boundsHeight } : undefined;
      // Always measure at the authored position. Keep the measured shift out of the next measurement.
      const originalX = text.getAttribute("x")!, originalY = text.getAttribute("y")!, originalSize = text.getAttribute("font-size")!;
      let font = size;
      if (region) {
        text.setAttribute("x", String(labelX));
        text.setAttribute("y", String(labelY));
        if (minPx) {
          const scale = text.getScreenCTM?.()?.a;
          if (scale && scale > 0) font = Math.max(size, minPx / scale);
        }
        text.setAttribute("font-size", String(font));
      }
      let b = text.getBBox();
      if (region && (fitSlot || band) && b.width && b.height) {
        // Allow for pill padding (5/1) and a further one-unit inset on each side.
        const ratio = Math.min((region.width - 12) / b.width, (region.height - 4) / b.height);
        if (ratio > 0 && ratio < 1) {
          font *= ratio;
          text.setAttribute("font-size", String(font));
          b = text.getBBox();
        }
      }
      const place = () => {
        const pill = { x: b.x - 5, y: b.y - 1, width: b.width + 10, height: b.height + 2 };
        return region ? placePill(pill, region, avoid) : pill;
      };
      let box = place();
      // At a corner the field edge may divide the entire slot in two.
      // Only retry when translation alone cannot clear the obstruction.
      if (avoid && region && b.width) {
        const initial = font;
        for (const factor of [0.85, 0.7, 0.55]) {
          if (!avoid.some(obstacle => touches(box, obstacle))) break;
          if (minPx && initial * factor * (text.getScreenCTM()?.a ?? 0) < minPx) break;
          font = initial * factor;
          text.setAttribute("font-size", String(font));
          b = text.getBBox();
          box = place();
        }
      }
      if (region) {
        text.setAttribute("x", originalX);
        text.setAttribute("y", originalY);
        text.setAttribute("font-size", originalSize);
      }
      if (!b.width) return;
      const dx = box.x - (b.x - 5), dy = box.y - (b.y - 1);
      setLayout(old => old && old.dx === dx && old.dy === dy && old.font === font && old.box.x === box.x &&
        old.box.y === box.y && old.box.width === box.width && old.box.height === box.height ? old : { box, dx, dy, font });
    };
    measure();
    void document.fonts?.ready.then(measure);
    const observer = minPx && text.ownerSVGElement && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (observer && text.ownerSVGElement) observer.observe(text.ownerSVGElement);
    return () => { active = false; observer?.disconnect(); };
  }, [labelX, labelY, size, labelAnchor, children, boundsX, boundsY, boundsWidth, boundsHeight, fitSlot, minPx, avoid, band, wrap, layer]);
  const box = layout?.box;
  const caption = (
    <g aria-hidden={layer ? true : undefined} style={{ pointerEvents: "none" }}>
      {box && <rect x={box.x} y={box.y} width={box.width} height={box.height} rx={5} fill={SCENE.underStroke} opacity={0.82} />}
      <text ref={ref} data-phone-frame-label={rows ? key : undefined} x={labelX + (wrap ? 0 : layout?.dx ?? 0)} y={labelY + (layout?.dy ?? 0)}
        transform={wrap && layout ? `translate(${layout.dx} 0)` : undefined}
        fontSize={layout?.font ?? size} textAnchor={labelAnchor} fill={fill}>
        {wrap ? <><tspan x={labelX}>{words.slice(0, split).join(" ")} </tspan><tspan x={labelX} dy="1.15em">{words.slice(split).join(" ")}</tspan></> : children}
      </text>
    </g>
  );
  // Keep the original drawing and its accessible alternative together.
  // Paint the caption above the field shade but below the drag controls.
  return layer ? createPortal(caption, layer) : caption;
}

interface ArrowProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  dashed?: boolean;
}

/** A line with a filled arrowhead at (x2, y2), on a dark under-stroke. Drawn with a polygon (no <marker> ids, no text glyph arrows: nothing to mirror in RTL). */
export function SceneArrow({ x1, y1, x2, y2, color = SCENE.label, width = STROKE.medium, dashed }: ArrowProps) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = width * 3.4;
  const bx = x2 - Math.cos(a) * h;
  const by = y2 - Math.sin(a) * h;
  const px = -Math.sin(a) * h * 0.55;
  const py = Math.cos(a) * h * 0.55;
  const head = `${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`;
  return (
    <g aria-hidden>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={SCENE.underStroke} strokeWidth={width + UNDER} strokeLinecap="round" />
      <polygon points={head} fill={SCENE.underStroke} stroke={SCENE.underStroke} strokeWidth={UNDER} strokeLinejoin="round" />
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dashed ? "4 5" : undefined} />
      <polygon points={head} fill={color} />
    </g>
  );
}

interface UnderProps {
  stroke: string;
  width: number;
  dash?: string;
  opacity?: number;
  children: (p: { stroke: string; strokeWidth: number; strokeDasharray?: string; opacity?: number; fill?: string; strokeLinecap?: "round" }) => ReactNode;
}

/**
 * An accent stroke drawn twice: first the dark under-stroke (solid, wider), then the accent itself, so a dashed or thin
 * interactive / guide line reads on ANY fill. `children` receives the SVG stroke props for each pass and returns the element.
 */
export function UnderStroked({ stroke, width, dash, opacity, children }: UnderProps) {
  return (
    <>
      {children({ stroke: SCENE.underStroke, strokeWidth: width + UNDER * 2, opacity: 0.85, fill: "none", strokeLinecap: "round" })}
      {children({ stroke, strokeWidth: width, strokeDasharray: dash, opacity })}
    </>
  );
}

interface LimbPoint {
  x: number;
  y: number;
  /** Width of the limb at this joint. */
  w: number;
}

/**
 * A tapered, outlined limb through the given joints (shoulder → elbow → wrist → hand): a quad per segment plus a round joint,
 * drawn twice (outline pass, then the fill pass) so the outline is only the outer contour. Not a constant-width tube.
 */
export function Limb({ pts, fill = SCENE.limb, outline = SCENE.edge, outlineWidth = STROKE.thin * 2, opacity = 1 }: { pts: LimbPoint[]; fill?: string; outline?: string; outlineWidth?: number; opacity?: number }) {
  const shapes = pts.slice(0, -1).map((p, i) => {
    const q = pts[i + 1]!;
    const a = Math.atan2(q.y - p.y, q.x - p.x) + Math.PI / 2;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    return `M ${p.x + (dx * p.w) / 2} ${p.y + (dy * p.w) / 2} L ${q.x + (dx * q.w) / 2} ${q.y + (dy * q.w) / 2} L ${q.x - (dx * q.w) / 2} ${q.y - (dy * q.w) / 2} L ${p.x - (dx * p.w) / 2} ${p.y - (dy * p.w) / 2} Z`;
  });
  const parts = (
    <>
      {shapes.map((d, i) => (
        <path key={i} d={d} />
      ))}
      {pts.map((p, i) => (
        <circle key={`c${i}`} cx={p.x} cy={p.y} r={p.w / 2} />
      ))}
    </>
  );
  return (
    <g opacity={opacity}>
      <g fill={outline} stroke={outline} strokeWidth={outlineWidth} strokeLinejoin="round">
        {parts}
      </g>
      <g fill={fill} stroke={fill} strokeWidth={0.5}>
        {parts}
      </g>
    </g>
  );
}

interface HeadProps {
  cx: number;
  cy: number;
  /** Scale (1 = skull about 76 units deep, 86 tall). */
  s: number;
  /** +1 = the face looks toward +x, −1 = toward −x (the drawing is mirrored; never by RTL). */
  facing: 1 | -1;
  /** Drawn when the chin cue is scored in this projection: tucked tilts the face down, elevated lifts it. */
  chin?: ChinPositionId;
  /** Extra rotation (SVG degrees, applied about the head centre before mirroring): −90 turns a face looking +x to look up (supine). */
  turn?: number;
}

/**
 * Profile of the head and the start of the neck: skull, forehead, nose, lips, chin and the under-jaw in ONE silhouette (no ear
 * or eye: nothing the drawing does not need). The head tilts about the neck (chin tucked = the face down, elevated = up).
 * Drawing only; never a measurement (the chin is a patient-cue choice).
 */
export function HeadProfile({ cx, cy, s, facing, chin, turn = 0 }: HeadProps) {
  const tilt = chin === "tucked" ? 20 : chin === "elevated" ? -9 : 0;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${facing * s} ${s}) rotate(${turn})`}>
      <g transform={`rotate(${tilt} 0 44)`}>
        <path
          d="M 0 -42 C 22 -42 36 -30 35 -12 L 37 -4 L 48 10 L 36 14 L 38 20 L 36 26 L 34 38 C 30 40 22 42 12 44 L -12 44 C -26 34 -38 20 -38 -2 C -38 -28 -22 -42 0 -42 Z"
          fill={SCENE.head}
          stroke={SCENE.edge}
          strokeWidth={STROKE.thin / s}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}
