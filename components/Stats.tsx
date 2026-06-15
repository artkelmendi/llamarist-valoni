"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const stats = [
  { value: 2500, suffix: "+", label: "Vetura të riparuara" },
  { value: 15, suffix: " vite", label: "Përvojë në llamarinë" },
  { value: 100, suffix: "%", label: "Ngjyrë e përputhur" },
  { value: 5, suffix: ".0★", label: "Vlerësim nga klientët" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-12">
      <div className="container-x">
        <div className="glass-card grid grid-cols-2 gap-px overflow-hidden lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-center gap-1 bg-white/[0.02] px-6 py-10 text-center"
            >
              <span className="font-display text-4xl font-extrabold tracking-tight text-gradient-brand sm:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </span>
              <span className="mt-1 text-sm text-zinc-400">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
