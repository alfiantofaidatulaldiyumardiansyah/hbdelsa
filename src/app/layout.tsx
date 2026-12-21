import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

// Pratinjau tautan hanya memuat judul karya, tanpa isi surat (PRD FR-11). noindex (AC-13).
export const metadata: Metadata = {
  title: "Elsa Nurfadilah — Happy Birthday 18th",
  description: "A little universe, made just for you.",
  robots: { index: false, follow: false },
  openGraph: { title: "Elsa Nurfadilah — Happy Birthday 18th", type: "website" },
};
export const viewport: Viewport = { themeColor: "#0a1a3d", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
