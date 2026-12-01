import { ImageResponse } from "next/og";

export const alt = "Martin Echavarria — Health tech product leader";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const EKG =
  "0,330 140,330 160,315 175,330 200,330 212,345 228,200 244,370 258,330 310,330 330,305 360,330 " +
  "520,330 540,315 555,330 580,330 592,345 608,200 624,370 638,330 690,330 710,305 740,330 " +
  "900,330 920,315 935,330 960,330 972,345 988,200 1004,370 1018,330 1070,330 1090,305 1120,330 1200,330";

export default function OpengraphImage() {
  const vitals = [
    { label: "ARR RETAINED", value: "$5.5M", color: "#46f0a8" },
    { label: "PATIENTS", value: "220K+", color: "#5fd8ff" },
    { label: "ACTIVATION", value: "40→70%", color: "#ffc15e" },
    { label: "PROVIDER ADOPTION", value: "2×", color: "#b8a2ff" },
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#050d0b",
          color: "#d9efe7",
          padding: "56px 64px",
          position: "relative",
        }}
      >
        <svg width="1200" height="630" style={{ position: "absolute", top: 0, left: 0, opacity: 0.35 }}>
          <polyline points={EKG} fill="none" stroke="#46f0a8" strokeWidth="4" />
        </svg>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#46f0a8" }}>
          MARTIN ECHAVARRIA · HEALTH TECH PRODUCT LEADER
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 68, lineHeight: 1.05, color: "white", maxWidth: 1000 }}>
          I build health tech by sitting with the people who use it.
        </div>
        <div style={{ display: "flex", marginTop: "auto", gap: 16 }}>
          {vitals.map((v) => (
            <div
              key={v.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                border: "2px solid #16302a",
                background: "#0a1714",
                borderRadius: 16,
                padding: "18px 22px",
              }}
            >
              <div style={{ fontSize: 16, letterSpacing: 2, color: v.color }}>{v.label}</div>
              <div style={{ fontSize: 50, fontWeight: 700, color: v.color, marginTop: 6 }}>{v.value}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
