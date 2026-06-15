"use client";

import { brands } from "@/lib/site";

/**
 * Brand marquee. Currently renders brand names as styled wordmarks.
 * When the logo files arrive, drop them in /public/logos and replace the
 * <span> below with <img src={`/logos/${b}.svg`} ... />.
 */
export default function Brands() {
  const row = [...brands, ...brands];
  return (
    <section className="relative border-y border-white/5 bg-ink-900/40 py-8">
      <p className="container-x mb-6 text-center text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
        Punojmë me të gjitha markat
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-10 px-5">
          {row.map((b, i) => (
            <span
              key={`${b}-${i}`}
              className="whitespace-nowrap font-display text-2xl font-bold text-zinc-500 transition-colors hover:text-white sm:text-3xl"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
