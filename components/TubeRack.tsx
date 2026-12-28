/** Original illustration: a sample-tube rack, each tube labelled with what it is used for. */
export function TubeRack({ labels, className }: { labels: string[]; className?: string }) {
  const tubes = [
    { cap: "#7b5ea7", fill: "#b4202e", level: 0.55 },
    { cap: "#7d8590", fill: "#a31b28", level: 0.48 },
    { cap: "#d9a520", fill: "#e8c86a", level: 0.4 },
    { cap: "#3f87c4", fill: "#9e1d2a", level: 0.6 },
    { cap: "#f2f2f2", fill: "#f0d35a", level: 0.5, cup: true },
  ];
  const w = 70;
  return (
    <svg viewBox="0 0 420 300" className={className} role="img" aria-label={labels.join(", ")}>
      <defs>
        <linearGradient id="glass" x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset="1" stopColor="#dfe8f2" stopOpacity=".95" />
        </linearGradient>
        <linearGradient id="rack" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2a5d99" />
          <stop offset="1" stopColor="#1d4e89" />
        </linearGradient>
      </defs>
      <ellipse cx="210" cy="272" rx="190" ry="12" fill="#1d4e89" opacity=".12" />
      {tubes.map((tb, i) => {
        const x = 40 + i * w;
        const top = 40;
        const h = 190;
        const liq = h * tb.level;
        if (tb.cup) {
          return (
            <g key={i}>
              <rect x={x - 4} y={122} width="44" height="100" rx="6" fill="url(#glass)" stroke="#b7c6d8" strokeWidth="2" />
              <rect x={x - 2} y={222 - 60} width="40" height="58" rx="5" fill={tb.fill} opacity=".85" />
              <rect x={x - 8} y={110} width="52" height="16" rx="4" fill={tb.cap} stroke="#b7c6d8" strokeWidth="2" />
              <rect x={x + 2} y={140} width="4" height="70" rx="2" fill="#fff" opacity=".7" />
            </g>
          );
        }
        return (
          <g key={i}>
            <rect x={x} y={top} width="36" height={h} rx="18" fill="url(#glass)" stroke="#b7c6d8" strokeWidth="2" />
            <rect x={x + 3} y={top + h - liq} width="30" height={liq - 3} rx="15" fill={tb.fill} />
            <rect x={x + 7} y={top + 26} width="4" height={h - 60} rx="2" fill="#fff" opacity=".75" />
            <rect x={x - 3} y={top - 22} width="42" height="30" rx="6" fill={tb.cap} />
            <rect x={x - 3} y={top - 22} width="42" height="9" rx="4" fill="#fff" opacity=".22" />
            <rect x={x + 4} y={top + 70} width="28" height="40" rx="3" fill="#fff" stroke="#c9d4e1" />
            <path d={`M${x + 9} ${top + 80}h18M${x + 9} ${top + 88}h12M${x + 9} ${top + 96}h16`} stroke="#9aabbf" strokeWidth="2" />
          </g>
        );
      })}
      <rect x="22" y="196" width="376" height="18" rx="5" fill="url(#rack)" />
      <rect x="22" y="196" width="376" height="5" rx="3" fill="#fff" opacity=".18" />
      <rect x="30" y="214" width="12" height="52" fill="#13355e" />
      <rect x="378" y="214" width="12" height="52" fill="#13355e" />
      <rect x="22" y="252" width="376" height="14" rx="5" fill="#13355e" />
      {labels.slice(0, 5).map((l, i) => (
        <text key={l} x={58 + i * w} y="296" textAnchor="middle" fontSize="15" fontWeight="600" fill="#33475e" fontFamily="Mukta, sans-serif">{l}</text>
      ))}
    </svg>
  );
}
