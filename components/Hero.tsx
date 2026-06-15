"use client";

import { motion } from "framer-motion";
import { Phone, Star, ShieldCheck, ArrowDown } from "lucide-react";
import { site, showcasePairs } from "@/lib/site";
import BeforeAfter from "./BeforeAfter";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-faint [background-size:46px_46px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="absolute right-0 top-40 h-[380px] w-[380px] rounded-full bg-gold-500/10 blur-[120px]" />
      </div>

      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span className="eyebrow">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-500" />
                BMW · Audi · VW · Mercedes & më shumë
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.2rem]"
            >
              <span className="text-gradient">Vetura jote</span>
              <br />
              <span className="text-gradient-brand">si e re përsëri.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400"
            >
              Te <span className="font-semibold text-white">Auto Llamarist Valoni</span> riparojmë
              llamarinën, heqim gunga e gërvishtje dhe rikthejmë formën origjinale të karocerisë.
              Saktësi, përkushtim dhe një përfundim që flet vetë.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href={site.phoneHref} className="btn-primary group">
                <Phone className="h-4 w-4" />
                Telefono tani
                <span className="absolute inset-0 -z-0 translate-x-[-120%] bg-white/20 [clip-path:polygon(0_0,40%_0,20%_100%,0_100%)] transition-transform duration-700 group-hover:translate-x-[320%]" />
              </a>
              <a href="#para-pas" className="btn-ghost">
                Shiko Para / Pas
              </a>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <span className="text-sm text-zinc-400">
                  <span className="font-semibold text-white">5.0</span> nga klientët
                </span>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="text-sm text-zinc-400">
                <span className="font-semibold text-white">15+ vite</span> përvojë
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="text-sm text-zinc-400">
                <span className="font-semibold text-white">Garanci</span> në punim
              </div>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
            className="relative"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-600/30 via-transparent to-gold-500/20 blur-2xl" />
            <BeforeAfter src={showcasePairs[1].src} />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="glass-card absolute -bottom-6 -left-4 hidden items-center gap-3 px-4 py-3 sm:flex"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/20 text-emerald-400">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div className="text-sm leading-tight">
                <p className="font-semibold text-white">Përfundim pa kusur</p>
                <p className="text-xs text-zinc-400">formë e rikthyer 100%</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.a
          href="#sherbimet"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mx-auto mt-16 flex w-fit flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-zinc-500"
        >
          Zbulo më shumë
          <ArrowDown className="h-4 w-4 animate-bounce text-brand-500" />
        </motion.a>
      </div>
    </section>
  );
}
