import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** 1200x630 link preview with the lab's name, used by WhatsApp and other apps. */
export function ogImage(name: string, area: string) {
  const caps = ["#7b5ea7", "#7d8590", "#d9a520", "#3f87c4"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", width: 760, background: "#13355e", color: "#fff" }}>
          <div style={{ fontSize: 30, opacity: 0.8 }}>{area}</div>
          <div style={{ fontSize: name.length > 22 ? 66 : 80, fontWeight: 800, lineHeight: 1.05, marginTop: 12 }}>{name}</div>
          <div style={{ fontSize: 32, marginTop: 28, opacity: 0.9 }}>Test rates · Home collection · Reports on WhatsApp</div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "flex-end", justifyContent: "center", gap: 22, paddingBottom: 120, background: "#eef3f9" }}>
          {caps.map((c, i) => (
            <div key={c} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 70, height: 40, background: c, borderRadius: 10 }} />
              <div style={{ width: 58, height: 250 + (i % 2) * 30, background: "#ffffff", border: "4px solid #b7c6d8", borderRadius: "0 0 30px 30px", display: "flex", alignItems: "flex-end", padding: 6 }}>
                <div style={{ width: "100%", height: 120 + i * 15, background: i === 2 ? "#e8c86a" : "#b4202e", borderRadius: "0 0 24px 24px" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
