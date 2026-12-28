/**
 * Everything that changes from one lab to the next lives here and in /data.
 * To make a new lab's site, edit this file, data/tests.json and data/packages.json.
 */
export type Lang = "en" | "hi" | "mr";
export type L10n = Record<Lang, string>;

export type DayHours = { open: string; close: string } | null; // 24h "HH:MM", null = closed

export const lab = {
  /** "demo": shows the sample label, noindex everywhere, buttons go to NEXT_PUBLIC_DEMO_PHONE.
   *  "live": a real client site, indexable, with sitemap and structured data. */
  mode: "demo" as "demo" | "live",

  name: {
    en: "Demo Pathology Lab",
    hi: "डेमो पैथोलॉजी लैब",
    mr: "डेमो पॅथॉलॉजी लॅब",
  } satisfies L10n,
  /** Shown under the name and in the hero. */
  area: { en: "Kondhwa, Pune", hi: "कोंढवा, पुणे", mr: "कोंढवा, पुणे" } satisfies L10n,
  tagline: {
    en: "Clear rates for every test, reports on WhatsApp and sample collection from your home.",
    hi: "हर जांच की साफ़ दर, रिपोर्ट WhatsApp पर और घर से सैंपल कलेक्शन।",
    mr: "प्रत्येक तपासणीचा स्पष्ट दर, रिपोर्ट WhatsApp वर आणि घरून नमुना संकलन.",
  } satisfies L10n,

  /** Digits with country code, no + or spaces. Ignored in demo mode (see .env). */
  phone: "910000000000",
  whatsapp: "910000000000",
  /** How the phone number is printed on the page and rate card. */
  phoneDisplay: "+91 00000 00000",

  address: {
    en: "Shop 4, Example Plaza, Kondhwa Budruk, Pune 411048",
    hi: "दुकान 4, एग्ज़ाम्पल प्लाज़ा, कोंढवा बुद्रुक, पुणे 411048",
    mr: "दुकान 4, एक्झाम्पल प्लाझा, कोंढवा बुद्रुक, पुणे 411048",
  } satisfies L10n,
  mapLink: "https://www.google.com/maps/search/?api=1&query=Kondhwa+Budruk+Pune",
  /** Used in structured data for live sites. */
  geo: { city: "Pune", region: "Maharashtra", postalCode: "411048", country: "IN" },

  /** Index 0 = Sunday. Times are Asia/Kolkata. */
  timings: [
    { open: "07:00", close: "13:00" },
    { open: "07:00", close: "21:00" },
    { open: "07:00", close: "21:00" },
    { open: "07:00", close: "21:00" },
    { open: "07:00", close: "21:00" },
    { open: "07:00", close: "21:00" },
    { open: "07:00", close: "21:00" },
  ] as DayHours[],
  /** Dates the lab is closed, YYYY-MM-DD. */
  holidays: ["2027-01-26", "2027-03-03"],

  colors: {
    brand: "#1b4fa8", // buttons, links, prices
    brandDark: "#0f2f6b",
    navy: "#0b1f44", // hero and footer background
    action: "#0e7a49", // WhatsApp and open-now
  },
  /** Put the lab's logo in /public and set its path, or leave empty to use the initials mark. */
  logo: "",

  services: { homeCollection: true, sonography: true, xray: true, ecg: true },

  /** Optional trust details. Leave empty and they stay hidden on live sites.
   *  Never fill these with anything the lab has not given you in writing. */
  registrationNumber: "",
  pathologist: { name: "", qualification: "" },
  accreditation: "", // e.g. the lab's own NABL certificate number, only if they hold one

  ratesUpdated: "2026-12-28",
  /** Full public URL of a live site, used for sitemap, canonical and link previews. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
};

export type Lab = typeof lab;
