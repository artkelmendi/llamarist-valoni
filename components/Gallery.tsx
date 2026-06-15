"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";
import Reveal from "./Reveal";
import CarArt from "./CarArt";
import { galleryShots } from "@/lib/site";

function Shot({
  src,
  fallback,
}: {
  src: string;
  fallback: "before" | "after";
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <CarArt
        variant={fallback}
        className="h-full w-full transition-transform duration-700 group-hover:scale-105"
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      draggable={false}
    />
  );
}

export default function Gallery() {
  return (
    <section id="galeria" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow">Galeria</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                Punime që <span className="text-gradient-brand">krenohemi</span> t&apos;i tregojmë
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <a href="#kontakt" className="btn-ghost">
              Sjell veturën tënde
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryShots.map((it, i) => (
            <Reveal key={it.tag} delay={(i % 3) * 0.07}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-card"
              >
                <Shot src={it.src} fallback={i % 2 === 0 ? "after" : "before"} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
                  <div>
                    <p className="font-display font-bold text-white">{it.tag}</p>
                    <p className="text-xs text-zinc-300">{it.note}</p>
                  </div>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/40 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                    <ImagePlus className="h-4 w-4" />
                  </span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-zinc-600">
          * Imazhet janë ilustruese — do të zëvendësohen me foto reale të punimeve.
        </p>
      </div>
    </section>
  );
}
