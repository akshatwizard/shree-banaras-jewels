import localFont from "next/font/local";

// Self-hosted (OFL) copies of the two site fonts, so no Google Fonts request is needed.
export const serif = localFont({
  src: [
    { path: "../fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/cormorant-garamond-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const sans = localFont({
  src: [
    { path: "../fonts/lato-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/lato-latin-700-normal.woff2", weight: "700" },
    { path: "../fonts/lato-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
});
