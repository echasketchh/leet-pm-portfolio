import { ImageResponse } from "next/og";
import { CASES } from "@/lib/content";

export const alt = "Case study by Martin Echavarria, health tech product leader";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export default async function CaseImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CASES.find((x) => x.slug === slug);
  if (!c) return new Response("Not found", { status: 404 });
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
          MARTIN ECHAVARRIA · CASE STUDY
        </div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 64, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1040 }}>
          {c.title}
        </div>
        <div style={{ display: "flex", alignItems: "baseline", marginTop: "auto", borderTop: "2px solid #e3e1da", paddingTop: 26, gap: 24 }}>
          <span style={{ fontSize: 84, color: "#0a6b57" }}>{c.result.value}</span>
          <span style={{ fontSize: 32, color: "#3a423e" }}>{c.result.label}</span>
        </div>
      </div>
    ),
    size
  );
}
