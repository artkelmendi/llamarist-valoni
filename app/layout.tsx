import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auto Llamarist Valoni — Riparim Llamarine & Bojatisje Profesionale",
  description:
    "Auto Llamarist Valoni — mjeshtër i llamarinës dhe bojës për BMW, Audi, VW, Mercedes dhe çdo markë tjetër. Riparim pas aksidenti, heqje gungash e gërvishtjesh, lyerje profesionale. Vetura juaj si e re.",
  keywords: [
    "llamarist",
    "auto llamarist",
    "riparim llamarine",
    "bojatisje veture",
    "riparim pas aksidenti",
    "BMW",
    "Audi",
    "Volkswagen",
    "Mercedes",
    "Valoni",
  ],
  openGraph: {
    title: "Auto Llamarist Valoni",
    description:
      "Mjeshtër i llamarinës dhe bojës — vetura juaj si e re. BMW, Audi, VW, Mercedes dhe më shumë.",
    type: "website",
    locale: "sq_AL",
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sq">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Sora:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
