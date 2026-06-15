"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Reveal from "./Reveal";

const reviews = [
  {
    name: "Arben K.",
    car: "BMW Seria 5",
    text: "Pata një gërvishtje të madhe në derë. Valoni e riparoi aq mirë sa s'e gjen dot ku ishte. Ngjyra e përputhur perfekt!",
  },
  {
    name: "Fatlinda M.",
    car: "Audi A3",
    text: "Shërbim i shpejtë dhe profesional. Çmim korrekt dhe rezultat mbi pritshmëritë. E rekomandoj me sytë mbyllur.",
  },
  {
    name: "Gentian B.",
    car: "VW Passat",
    text: "Pas një aksidenti, vetura dukej e shkatërruar. Ma kthyen si të re. Mjeshtëri e vërtetë në llamarinë.",
  },
  {
    name: "Drilon S.",
    car: "Mercedes C-Class",
    text: "Cilësi e nivelit të lartë. Kujdes ndaj detajeve dhe komunikim i shkëlqyer gjatë gjithë procesit.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">Klientët tanë</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Besimi i tyre, <span className="text-gradient-brand">krenaria jonë</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={(i % 2) * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card relative h-full p-7"
              >
                <Quote className="absolute right-6 top-6 h-10 w-10 text-white/5" />
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="mt-4 text-zinc-300">“{r.text}”</p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-display font-bold text-white">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{r.name}</p>
                    <p className="text-xs text-zinc-500">{r.car}</p>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
