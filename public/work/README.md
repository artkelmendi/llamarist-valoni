# Fotot e punimeve (Para / Pas)

Vendos këtu fotot reale të veturave para dhe pas riparimit.

## Para / Pas (slider-i)
Përdor çifte fotosh me të njëjtin kënd, p.sh:
- `1-before.jpg` dhe `1-after.jpg`

Pastaj te `components/Showcase.tsx` ose `components/Hero.tsx`:

```tsx
<BeforeAfter beforeSrc="/work/1-before.jpg" afterSrc="/work/1-after.jpg" />
```

## Galeria
Vendos foto të punimeve të përfunduara dhe zëvendëso `CarArt` te `components/Gallery.tsx`:

```tsx
<img src="/work/bmw-3.jpg" className="h-full w-full object-cover" />
```
