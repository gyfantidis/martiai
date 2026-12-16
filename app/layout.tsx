import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "martiAI — οι 3 πρώτες νίκες σου με AI",
  description: "Τεστ ενός λεπτού που βρίσκει τις 3 λύσεις AI που ταιριάζουν στην επιχείρησή σου.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#020617",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el">
      <body className="min-h-dvh">
        <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] md:max-w-3xl md:px-8 lg:max-w-6xl lg:px-12 lg:pb-12 lg:pt-10 xl:max-w-7xl xl:px-16 xl:pb-16 xl:pt-12 2xl:max-w-[100rem]">
          {children}
        </main>
      </body>
    </html>
  );
}
