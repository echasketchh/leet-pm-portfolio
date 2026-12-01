import { ImageResponse } from "next/og";

export const alt = "Martin Echavarria, product leader in health tech";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const clients = ["Navigating Care", "One to One Health", "Bloom Healthcare", "Arena Labs"];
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
          I was going to be a doctor.
        </div>
        <div style={{ display: "flex", fontSize: 70, lineHeight: 1.04, letterSpacing: -1.5, color: "#0a6b57" }}>
          Now I build software for them.
        </div>
        <div style={{ display: "flex", marginTop: "auto", borderTop: "2px solid #e3e1da", paddingTop: 26, gap: 36, fontSize: 26, color: "#3a423e" }}>
          <span style={{ color: "#6b736f" }}>Recent work with</span>
          {clients.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>
    ),
    size
  );
}
