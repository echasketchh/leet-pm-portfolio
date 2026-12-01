import { ImageResponse } from "next/og";

export const alt = "Martin Echavarria — Product leader, health tech";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SIGNAL = "0,40 140,40 150,34 158,40 170,40 175,46 183,6 191,56 197,40 216,40 230,32 245,40 1072,40";

export default function OpengraphImage() {
  const stats = [
    { value: "$5.5M", label: "ARR retained" },
    { value: "220K+", label: "patients served" },
    { value: "40→70%", label: "activation" },
    { value: "2×", label: "provider adoption" },
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#f6f5f1",
          color: "#0f1412",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: "#6b736f" }}>
          MARTIN ECHAVARRIA · PRODUCT LEADER, HEALTH TECH
        </div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 70, lineHeight: 1.04, letterSpacing: -1.5, maxWidth: 1000 }}>
          I build health tech by sitting with the people who use it.
        </div>
        <svg width="1072" height="64" style={{ marginTop: 26 }}>
          <polyline points={SIGNAL} fill="none" stroke="#0a6b57" strokeWidth="3" />
        </svg>
        <div style={{ display: "flex", marginTop: "auto", borderTop: "2px solid #e3e1da", paddingTop: 26 }}>
          {stats.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ fontSize: 52, fontWeight: 600, letterSpacing: -1 }}>{s.value}</div>
              <div style={{ fontSize: 20, color: "#6b736f", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
