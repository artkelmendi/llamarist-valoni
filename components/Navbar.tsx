"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Wrench } from "lucide-react";
import { site } from "@/lib/site";

const links = [
  { href: "#sherbimet", label: "Shërbimet" },
  { href: "#para-pas", label: "Para / Pas" },
  { href: "#procesi", label: "Procesi" },
  { href: "#galeria", label: "Galeria" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="container-x">
        <div
          className={`mt-3 flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "border border-white/10 bg-ink-900/80 shadow-card backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          {/* Logo — drop the real logo image here later */}
          <a href="#" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow">
              <Wrench className="h-5 w-5 text-white" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base font-extrabold tracking-tight text-white">
                Auto Llamarist <span className="text-brand-500">Valoni</span>
              </span>
              <span className="block text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                {site.tagline}
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={site.phoneHref} className="btn-primary !px-5 !py-2.5">
              <Phone className="h-4 w-4" />
              Telefono
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="container-x lg:hidden"
          >
            <div className="mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-ink-900/95 p-3 shadow-card backdrop-blur-xl">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-zinc-200 hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))}
              <a href={site.phoneHref} className="btn-primary mt-1">
                <Phone className="h-4 w-4" />
                Telefono tani
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
