import type { Group } from "@/lib/schema";

// Simple original line icons, one per test group.
const paths: Record<Group, string> = {
  blood: "M12 3c3.5 4.6 6 8 6 11a6 6 0 0 1-12 0c0-3 2.5-6.4 6-11Z M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5",
  sugar: "M7 4h10v6a5 5 0 0 1-10 0Z M9 20h6 M12 15v5 M10 7h4",
  thyroid: "M12 6v12 M12 9c-2-3-6-3-6 1 0 3 2 6 6 6 M12 9c2-3 6-3 6 1 0 3-2 6-6 6",
  liver: "M4 10c0-3 3-5 8-5 4 0 8 1 8 4 0 4-4 9-9 9-3 0-7-3-7-8Z M12 5v6",
  kidney: "M9 4C5 4 4 8 4 11s1 9 5 9c2.5 0 3-2 2-4-1-1.5-1-3.5 0-5 1-2 .5-7-2-7Z M15 4c4 0 5 4 5 7s-1 9-5 9",
  lipid: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z M8 11h2l1.5-2 2 4 1.5-2H16",
  vitamins: "M8.5 15.5 15.5 8.5a3.5 3.5 0 0 0-5-5l-7 7a3.5 3.5 0 0 0 5 5Z M7 7l5 5 M14 14l3 3 M20 16a3 3 0 1 1-6 0",
  fever: "M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0Z M12 9v6",
  urine: "M7 7h10l-1 13H8Z M6 4h12v3H6Z M10 12h4",
  hormones: "M6 6a2 2 0 1 0 0 .1 M18 6a2 2 0 1 0 0 .1 M12 18a2 2 0 1 0 0 .1 M7.5 7.5l3 8.5 M16.5 7.5l-3 8.5 M8 6h8",
  sonography: "M4 18c2-6 6-10 8-10s6 4 8 10 M8 18c1-3 2.5-5 4-5s3 2 4 5 M12 3v5",
  xray: "M5 3h14v18H5Z M12 6v12 M9 8h6 M8.5 11h7 M9 14h6",
  ecg: "M3 12h4l2-5 3 10 2-7 1.5 2H21",
};

export function GroupIcon({ group, className }: { group: Group; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d={paths[group]} />
    </svg>
  );
}
