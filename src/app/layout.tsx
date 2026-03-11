import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CINE + IA — DREAMS MATTER STUDIOS",
  description: "Diplomado en creación cinematográfica con inteligencia artificial. 24 sesiones, 12 semanas intensivas. Dreams Matter Studios.",
  keywords: "cine, IA, inteligencia artificial, cinematografía, diplomado, Dreams Matter Studios",
  openGraph: {
    title: "CINE + IA — DREAMS MATTER STUDIOS",
    description: "Diplomado en creación cinematográfica con inteligencia artificial.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@300;400;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
