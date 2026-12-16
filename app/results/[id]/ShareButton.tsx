"use client";

import { useState } from "react";

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    const data = { title: "martiAI", text: "Οι 3 πρώτες νίκες μου με AI", url };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // user cancelled the share sheet
    }
  }

  return (
    <button
      onClick={share}
      className="block w-full rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 py-4 text-center text-lg font-semibold text-white shadow-xl shadow-violet-600/30 transition active:scale-[0.98] md:hover:brightness-110 lg:py-5 lg:text-xl"
    >
      {copied ? "Αντιγράφηκε το link ✓" : "Μοιράσου τα αποτελέσματα"}
    </button>
  );
}
