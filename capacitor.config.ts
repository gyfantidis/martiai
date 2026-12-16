import type { CapacitorConfig } from "@capacitor/cli";
import { config as loadEnv } from "dotenv";

// Shell env wins. An empty CAP_SERVER_URL in .env is treated as unset.
loadEnv();

const serverUrl = process.env.CAP_SERVER_URL?.trim() || undefined;
const allowCleartext = !serverUrl || serverUrl.startsWith("http://");

/**
 * Native shells load the Next.js server (pages + /api/assess). They do not
 * statically export the app. `scripts/cap-sync.mjs` sets CAP_SERVER_URL per
 * platform when it is unset:
 *   iOS simulator  → http://localhost:3000
 *   Android emulator → http://10.0.2.2:3000
 * Set CAP_SERVER_URL to a deployed origin to point both platforms at it.
 * With no URL, the shell shows capacitor/www (offline fallback) so `cap sync` works.
 */
const config: CapacitorConfig = {
  appId: "com.martiai.app",
  appName: "martiAI",
  webDir: "capacitor/www",
  backgroundColor: "#020617",
  server: {
    ...(serverUrl ? { url: serverUrl } : {}),
    cleartext: allowCleartext,
    // Shown when the server URL cannot be loaded. Also the page `cap sync` copies.
    errorPath: "index.html",
  },
  ios: {
    // Full-bleed WebView. The site already sets viewport-fit=cover and pads
    // with env(safe-area-inset-*), same as mobile Safari.
    contentInset: "never",
    backgroundColor: "#020617",
  },
  android: {
    allowMixedContent: allowCleartext,
    backgroundColor: "#020617",
  },
  plugins: {
    SystemBars: {
      // Same insets as mobile Safari: viewport-fit=cover and env(safe-area-inset-*).
      insetsHandling: "native",
      initialViewportFitValueHint: "cover",
      style: "DARK",
    },
  },
};

export default config;
