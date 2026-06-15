# Auto Llamarist Valoni 🔧🚗

Faqe interneti premium për **Auto Llamarist Valoni** — mjeshtër i llamarinës dhe bojës për
BMW, Audi, VW, Mercedes dhe çdo markë tjetër.

Ndërtuar me **Next.js 15**, **Tailwind CSS** dhe **Framer Motion**, me dizajn modern, animacione
të buta dhe një slider interaktiv **Para / Pas**.

## Karakteristikat
- 🎨 Dizajn i nivelit premium (dark, gradient, glassmorphism)
- ✨ Animacione me Framer Motion (scroll reveal, hover, marquee)
- 🔀 Slider interaktiv **Para / Pas** (tërhiqe për të krahasuar)
- 📊 Numëratorë statistikash të animuar
- 📱 Plotësisht responsive (mobil → desktop)
- 🇦🇱 Përmbajtje në shqip
- 📞 Butona të lëvizshëm për telefon dhe WhatsApp

## Zhvillimi

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build për produksion
npm start        # nis versionin e ndërtuar
```

## Përshtatja e shpejtë

| Çfarë | Ku |
|------|-----|
| Numri, email, adresa, orari | `lib/site.ts` |
| Markat në marquee | `lib/site.ts` → `brands` |
| Logot e markave | `public/logos/` (shih README brenda) |
| Fotot e punimeve | `public/work/` (shih README brenda) |
| Shërbimet | `components/Services.tsx` |
| Recensionet | `components/Testimonials.tsx` |

> **Shënim:** Imazhet e veturave janë ilustrime SVG vendmbajtëse. Kur të vijnë fotot dhe logot
> reale, ndiqni udhëzimet te `public/logos/README.md` dhe `public/work/README.md`.
