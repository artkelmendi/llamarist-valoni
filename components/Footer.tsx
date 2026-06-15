"use client";

import { Wrench, Instagram, Facebook, Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-900/50">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow">
                <Wrench className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-lg font-extrabold text-white">
                Auto Llamarist <span className="text-brand-500">Valoni</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Mjeshtër i llamarinës dhe bojës. Riparojmë çdo markë — BMW, Audi, VW, Mercedes e më
              shumë — me përkushtim dhe garanci.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: Instagram, href: site.social.instagram },
                { icon: Facebook, href: site.social.facebook },
                { icon: Phone, href: site.phoneHref },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-brand-500/50 hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Shërbimet
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              {["Riparim llamarine", "Bojatisje", "Pas aksidenti", "Heqje gungash", "Pjesë të jashtme"].map(
                (l) => (
                  <li key={l}>
                    <a href="#sherbimet" className="transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Kontakt
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li>{site.address}</li>
              <li>{site.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Auto Llamarist Valoni. Të gjitha të drejtat e rezervuara.
          </p>
          <p>Punuar me përkushtim · Prishtinë, Kosovë</p>
        </div>
      </div>
    </footer>
  );
}
