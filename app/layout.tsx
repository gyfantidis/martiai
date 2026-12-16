import type { Metadata, Viewport } from "next";
import { Inter, Roboto_Condensed } from "next/font/google";
import "./globals.css";

const body = Inter({ subsets: ["latin", "greek"], variable: "--font-body", display: "swap" });
const display = Roboto_Condensed({ subsets: ["latin", "greek"], weight: ["700", "800"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: "martiAI — βρες το πολεμικό άθλημα που σου ταιριάζει",
  description: "Τεστ ενός λεπτού: σου προτείνουμε τα 3 τμήματα που ταιριάζουν σε σένα ή στο παιδί σου. Το πρώτο μάθημα δωρεάν.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0b0c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el" className={`${body.variable} ${display.variable}`}>
      <body className="min-h-dvh font-sans">
        <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))]">
          {children}
        </main>
      </body>
    </html>
  );
}
