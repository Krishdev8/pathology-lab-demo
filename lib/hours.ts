import { lab } from "@/lab.config";

export type Status =
  | { kind: "open"; closes: string }
  | { kind: "closed"; holiday: boolean; nextDay: number | null; dayOffset: number; opens: string };

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

/** Current open/closed state in Asia/Kolkata, whatever the visitor's own time zone. */
export function labStatus(now = new Date()): Status {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short",
    }).formatToParts(now).map((p) => [p.type, p.value]),
  );
  const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  const mins = Number(parts.hour) * 60 + Number(parts.minute);
  const ymd = (offset: number) => {
    const d = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day + offset));
    return d.toISOString().slice(0, 10);
  };
  const isHoliday = (offset: number) => lab.holidays.includes(ymd(offset));
  const today = lab.timings[wd];
  if (today && !isHoliday(0) && mins >= toMin(today.open) && mins < toMin(today.close))
    return { kind: "open", closes: today.close };
  for (let off = 0; off < 8; off++) {
    const day = (wd + off) % 7;
    const h = lab.timings[day];
    if (!h || isHoliday(off)) continue;
    if (off === 0 && mins >= toMin(h.open)) continue;
    return { kind: "closed", holiday: isHoliday(0), nextDay: day, dayOffset: off, opens: h.open };
  }
  return { kind: "closed", holiday: isHoliday(0), nextDay: null, dayOffset: 0, opens: "" };
}

/** "07:00" -> "7 am" / "21:00" -> "9 pm" (English), "7:00" / "21:00" style for Hindi and Marathi. */
export function clock(hhmm: string, lang: string) {
  const [h, m] = hhmm.split(":").map(Number);
  if (lang === "en") {
    const hr = h % 12 || 12;
    return `${hr}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "am" : "pm"}`;
  }
  const part = h < 12 ? (lang === "hi" ? "सुबह" : "सकाळी") : h < 16 ? (lang === "hi" ? "दोपहर" : "दुपारी") : h < 19 ? (lang === "hi" ? "शाम" : "संध्याकाळी") : (lang === "hi" ? "रात" : "रात्री");
  return `${part} ${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""}`;
}
