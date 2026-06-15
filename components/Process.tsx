"use client";

import { motion } from "framer-motion";
import { PhoneCall, ClipboardCheck, Hammer, Car } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    icon: PhoneCall,
    title: "1. Kontakti",
    desc: "Na telefono ose dërgo foto të dëmtimit. Përgjigjemi shpejt me një vlerësim fillestar.",
  },
  {
    icon: ClipboardCheck,
    title: "2. Vlerësimi & Oferta",
    desc: "Shqyrtojmë veturën nga afër dhe të japim një ofertë të qartë, pa surpriza.",
  },
  {
    icon: Hammer,
    title: "3. Riparimi",
    desc: "Riparim i llamarinës dhe bojatisje me kujdes maksimal nga mjeshtër me përvojë.",
  },
  {
    icon: Car,
    title: "4. Dorëzimi",
    desc: "E merr veturën të pastër, të shkëlqyer dhe si të re — me garanci në punim.",
  },
];

export default function Process() {
  return (
    <section id="procesi" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Si punojmë</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Një proces i <span className="text-gradient-brand">thjeshtë</span>, rezultat i
              përsosur
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="relative text-center">
                  <motion.span
                    whileHover={{ scale: 1.08 }}
                    className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-ink-850 text-brand-500 shadow-glow"
                  >
                    <s.icon className="h-6 w-6" />
                  </motion.span>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
