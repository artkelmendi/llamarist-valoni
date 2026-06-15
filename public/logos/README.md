# Logot e markave

Vendos këtu logot e markave (BMW, Audi, VW, Mercedes, etj.) si SVG ose PNG transparente.

Pas ngarkimit, hap `components/Brands.tsx` dhe zëvendëso tekstin me imazhet:

```tsx
<img src={`/logos/${b.toLowerCase()}.svg`} alt={b} className="h-9 w-auto opacity-70 hover:opacity-100" />
```

Logoja kryesore e biznesit (Auto Llamarist Valoni) mund të vendoset si
`/public/logo.svg` dhe të zëvendësohet ikona te `components/Navbar.tsx` dhe `components/Footer.tsx`.
