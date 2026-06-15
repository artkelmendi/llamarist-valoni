"use client";

import { motion } from "framer-motion";
import {
  Hammer,
  SprayCan,
  CarFront,
  Sparkles,
  Wrench,
  ShieldCheck,
} from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    icon: Hammer,
    title: "Riparim Llamarine",
    desc: "Rrafshim i gungave dhe deformimeve, rikthim i formës origjinale të karocerisë me precizion milimetrik.",
  },
  {
    icon: SprayCan,
    title: "Bojatisje & Lyerje",
    desc: "Ngjyrë e përputhur 100% me kabinë moderne lyerjeje. Përfundim shkëlqyes që zgjat me vite.",
  },
  {
    icon: CarFront,
    title: "Riparim pas Aksidenti",
    desc: "Nga dëmtimet e vogla deri te ato të rënda — e kthejmë veturën si para aksidentit.",
  },
  {
    icon: Sparkles,
    title: "Heqje Gërvishtjesh & Gungash",
    desc: "Heqje gungash pa bojë (PDR) dhe largim gërvishtjesh pa gjurmë, shpejt dhe pa kompromis.",
  },
  {
    icon: Wrench,
    title: "Pjesë të Jashtme",
    desc: "Zëvendësim dhe montim i pjesëve të jashtme — parakolp, fenerë, dyer, kapakë e shumë më tepër.",
  },
  {
    icon: ShieldCheck,
    title: "Polishim & Mbrojtje",
    desc: "Polishim profesional dhe mbrojtje e bojës që ruan shkëlqimin e veturës tuaj.",
  },
];

export default function Services() {
  return (
    <section id="sherbimet" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">Shërbimet tona</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Çdo gjë që i duhet <span className="text-gradient-brand">karocerisë</span> së veturës
              tënde
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg text-zinc-400">
              Specialistë të llamarinës dhe bojës me përvojë në çdo markë. Cilësi punimi që e shihni
              dhe e ndieni.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group glass-card relative h-full overflow-hidden p-7"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-600/10 blur-2xl transition-opacity duration-500 group-hover:bg-brand-600/25" />
                <div className="relative">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 text-brand-400 transition-colors group-hover:text-brand-500">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{s.desc}</p>
                </div>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-brand-500 to-gold-500 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
