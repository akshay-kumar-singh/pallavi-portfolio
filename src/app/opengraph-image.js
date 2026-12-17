import { ImageResponse } from "next/og";
import { site } from "./data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Made at build time, so a shared link shows a real card on LinkedIn, WhatsApp and X. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b1120",
          borderLeft: "14px solid #2dd4bf",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#2dd4bf",
              color: "#06201f",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            {site.initials}
          </div>
          <div style={{ fontSize: 28, color: "#a1afc4" }}>{site.location}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, color: "#e6edf7", letterSpacing: "-0.03em" }}>{site.name}</div>
          <div style={{ fontSize: 40, color: "#2dd4bf", marginTop: 8 }}>{`${site.role} · ${site.stack.join(", ")}`}</div>
        </div>

        <div style={{ display: "flex", gap: 64 }}>
          {site.stats.slice(0, 3).map((stat) => (
            <div key={stat.label} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 46, fontWeight: 800, color: "#e6edf7" }}>{stat.value}</div>
              <div style={{ fontSize: 22, color: "#6c7b93", marginTop: 6 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
