import localFont from "next/font/local";

/** Latin text. Self-hosted through next/font so the file is preloaded and the
 *  fallback is size-matched, which stops the page jumping when the font arrives. */
export const jakarta = localFont({
  src: [
    { path: "./fonts/jakarta-500.woff2", weight: "500" },
    { path: "./fonts/jakarta-600.woff2", weight: "600" },
    { path: "./fonts/jakarta-700.woff2", weight: "700" },
    { path: "./fonts/jakarta-800.woff2", weight: "800" },
  ],
  variable: "--font-jakarta",
  display: "swap",
  adjustFontFallback: "Arial",
});

/** Marathi and Hindi text (and the ₹ sign). Not preloaded, so English pages don't download it. */
export const mukta = localFont({
  src: [
    { path: "./fonts/mukta-dev-400.woff2", weight: "400" },
    { path: "./fonts/mukta-dev-600.woff2", weight: "600" },
    { path: "./fonts/mukta-dev-700.woff2", weight: "700" },
    { path: "./fonts/mukta-dev-800.woff2", weight: "800" },
  ],
  variable: "--font-mukta",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0900-097F, U+1CD0-1CF4, U+200C-200D, U+20B9, U+25CC, U+A8E0-A8FF" }],
});
