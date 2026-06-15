"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import CarArt from "./CarArt";

/**
 * Drag-to-reveal before/after comparison.
 *
 * Pass `src` to use one real photo for both sides — the "before" side gets a
 * worn (desaturated/darkened) filter so the difference reads clearly. Or pass
 * explicit `beforeSrc` / `afterSrc`. If an image fails to load, it falls back
 * to the stylized CarArt illustration so the site never shows a broken image.
 */
export default function BeforeAfter({
  src,
  beforeSrc,
  afterSrc,
  className = "",
}: {
  src?: string;
  beforeSrc?: string;
  afterSrc?: string;
  className?: string;
}) {
  const [pos, setPos] = useState(50);
  const [beforeFailed, setBeforeFailed] = useState(false);
  const [afterFailed, setAfterFailed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const after = afterSrc ?? src;
  const before = beforeSrc ?? src;

  const move = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, p)));
  }, []);

  return (
    <div
      ref={ref}
      className={`group relative aspect-[16/10] w-full select-none overflow-hidden rounded-3xl border border-white/10 shadow-card ${className}`}
      onMouseMove={(e) => dragging.current && move(e.clientX)}
      onMouseDown={(e) => {
        dragging.current = true;
        move(e.clientX);
      }}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchMove={(e) => move(e.touches[0].clientX)}
      onTouchStart={(e) => move(e.touches[0].clientX)}
    >
      {/* AFTER (full background) */}
      <div className="absolute inset-0">
        {after && !afterFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={after}
            alt="Pas riparimit"
            className="h-full w-full object-cover"
            onError={() => setAfterFailed(true)}
            draggable={false}
          />
        ) : (
          <CarArt variant="after" className="h-full w-full" />
        )}
        <span className="absolute right-4 top-4 rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
          Pas
        </span>
      </div>

      {/* BEFORE (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        {before && !beforeFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={before}
            alt="Para riparimit"
            className="h-full w-full object-cover [filter:grayscale(0.85)_brightness(0.62)_contrast(1.05)]"
            onError={() => setBeforeFailed(true)}
            draggable={false}
          />
        ) : (
          <CarArt variant="before" className="h-full w-full" />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-zinc-900/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-zinc-200 shadow-lg ring-1 ring-white/10">
          Para
        </span>
      </div>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-10 w-px bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.6)]"
        style={{ left: `${pos}%` }}
      >
        <motion.div
          whileTap={{ scale: 0.92 }}
          className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-white text-ink-900 shadow-xl ring-4 ring-brand-500/40"
        >
          <MoveHorizontal className="h-5 w-5" />
        </motion.div>
      </div>

      {/* Hint */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-4 py-1.5 text-xs font-medium text-white/80 opacity-100 backdrop-blur transition-opacity duration-500 group-hover:opacity-0">
        Tërhiq për të krahasuar ←→
      </div>
    </div>
  );
}
