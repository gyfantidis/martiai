"use client";

import { useState } from "react";

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: "martiAI", text: "Δες ποιο πολεμικό άθλημα μου ταιριάζει 🥋", url });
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
    <button onClick={share} className="btn-ghost">
      {copied ? "Αντιγράφηκε το link ✓" : "Μοιράσου το"}
    </button>
  );
}
