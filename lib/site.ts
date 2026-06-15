// Central place for all editable content. Swap text, phone, photos and logos here.
export const site = {
  name: "Auto Llamarist Valoni",
  shortName: "Llamarist Valoni",
  tagline: "Mjeshtëri në llamarinë",
  phone: "+383 44 000 000", // TODO: zëvendëso me numrin real
  phoneHref: "tel:+38344000000",
  whatsapp: "https://wa.me/38344000000", // TODO: numri real
  email: "info@llamaristvaloni.com", // TODO: email real
  address: "Rruga Kryesore, Prishtinë, Kosovë", // TODO: adresa reale
  hours: "Hën – Sht: 08:00 – 19:00",
  mapsQuery: "Prishtine",
  social: {
    instagram: "#",
    facebook: "#",
    tiktok: "#",
  },
};

// Foto vendmbajtëse (placeholder) — ngarkohen nga CDN-ja në shfletuesin e vizitorit.
// Kur të vijnë fotot reale, vendosi te /public/work dhe ndrysho këto në p.sh. "/work/1.jpg".
const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;

export const showcasePairs = [
  { src: u("1503376780353-7e6692767b70"), label: "Riparim pas aksidenti" },
  { src: u("1552519507-da3b142c6e3d"), label: "Rrafshim & rikthim forme" },
];

export const galleryShots = [
  { src: u("1552519507-da3b142c6e3d"), tag: "BMW Seria 3", note: "Riparim parakolpi" },
  { src: u("1503376780353-7e6692767b70"), tag: "Audi A4", note: "Riparim dere" },
  { src: u("1492144534655-ae79c964c9d7"), tag: "VW Golf", note: "Heqje gungash" },
  { src: u("1494976388531-d1058494cdd8"), tag: "Mercedes C-Class", note: "Pas aksidenti" },
  { src: u("1605559424843-9e4c228bf1c2"), tag: "BMW X5", note: "Drejtim shasie" },
  { src: u("1568605117036-5fe5e7bab0b7"), tag: "Audi Q5", note: "Saldim & punime metalike" },
];

export const brands = [
  "BMW",
  "Audi",
  "Volkswagen",
  "Mercedes-Benz",
  "Škoda",
  "Porsche",
  "Opel",
  "Ford",
  "Toyota",
  "Peugeot",
];
