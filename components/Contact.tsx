"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, Mail, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No backend yet — opens nothing, just confirms. Hook up to email/WhatsApp later.
    setSent(true);
  };

  return (
    <section id="kontakt" className="relative scroll-mt-24 py-24">
      <div className="pointer-events-none absolute right-0 top-20 h-[360px] w-[360px] rounded-full bg-brand-600/10 blur-[120px]" />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* Info */}
          <div>
            <Reveal>
              <span className="eyebrow">Kontakt</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                Gati ta kthejmë veturën <span className="text-gradient-brand">si të re?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-md text-lg text-zinc-400">
                Na shkruaj ose telefono për një ofertë falas. Përgjigjemi shpejt çdo ditë pune.
              </p>
            </Reveal>

            <div className="mt-9 grid gap-4">
              {[
                { icon: Phone, label: "Telefoni", value: site.phone, href: site.phoneHref },
                { icon: MessageCircle, label: "WhatsApp", value: "Shkruaj në WhatsApp", href: site.whatsapp },
                { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
                { icon: MapPin, label: "Adresa", value: site.address },
                { icon: Clock, label: "Orari", value: site.hours },
              ].map((c) => (
                <Reveal key={c.label} delay={0.12}>
                  <a
                    href={c.href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-transparent text-brand-400">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-zinc-500">
                        {c.label}
                      </span>
                      <span className="block font-medium text-white">{c.value}</span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <div className="glass-card p-7 sm:p-9">
              {sent ? (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-16 w-16 text-emerald-400" />
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Faleminderit!
                  </h3>
                  <p className="mt-2 max-w-xs text-zinc-400">
                    Kërkesa u regjistrua. Do t&apos;ju kontaktojmë sa më shpejt. Për urgjencë,
                    telefononi direkt.
                  </p>
                  <a href={site.phoneHref} className="btn-primary mt-6">
                    <Phone className="h-4 w-4" /> {site.phone}
                  </a>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-4">
                  <h3 className="font-display text-xl font-bold text-white">Merr ofertë falas</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Emri" name="name" placeholder="Emri juaj" required />
                    <Field label="Telefoni" name="phone" placeholder="+383 4_ ___ ___" required />
                  </div>
                  <Field label="Marka / Modeli" name="car" placeholder="p.sh. BMW Seria 3" />
                  <div>
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-400">
                      Përshkrimi i dëmtimit
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Trego shkurt çfarë i ka ndodhur veturës..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-brand-500/60"
                    />
                  </div>
                  <button type="submit" className="btn-primary mt-1 w-full">
                    <Send className="h-4 w-4" />
                    Dërgo kërkesën
                  </button>
                  <p className="text-center text-xs text-zinc-600">
                    Ose telefono direkt:{" "}
                    <a href={site.phoneHref} className="text-brand-400 hover:underline">
                      {site.phone}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-400">
        {label}
      </label>
      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-brand-500/60"
      />
    </div>
  );
}
