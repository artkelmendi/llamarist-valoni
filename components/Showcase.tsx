"use client";

import Reveal from "./Reveal";
import BeforeAfter from "./BeforeAfter";
import { CheckCircle2 } from "lucide-react";
import { showcasePairs } from "@/lib/site";

const points = [
  "Rrafshim i saktë i gungave dhe deformimeve",
  "Pa gjurmë, formë origjinale e rikthyer",
  "Materiale dhe punim cilësor",
  "Garanci në çdo punim",
];

export default function Showcase() {
  return (
    <section id="para-pas" className="relative scroll-mt-24 overflow-hidden py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[120px]" />
      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="eyebrow">Para / Pas</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                Diferenca që <span className="text-gradient-brand">flet vetë</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-lg text-zinc-400">
                Tërhiq vijën për të parë transformimin. Nga dëmtime e gërvishtje — te një përfundim që
                duket sikur nuk ka ndodhur kurrë asgjë.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <a href="#kontakt" className="btn-primary mt-9">
                Merr ofertë falas
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            {/* When real photos arrive: <BeforeAfter beforeSrc="/work/1-before.jpg" afterSrc="/work/1-after.jpg" /> */}
            <BeforeAfter src={showcasePairs[0].src} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
