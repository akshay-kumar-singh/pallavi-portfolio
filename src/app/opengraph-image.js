import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "./data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Made at build time, so a shared link shows a real card on LinkedIn, WhatsApp and X. */
export default function OpengraphImage() {
  const photo = `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "public", site.photo)).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 88px",
          background: "#ecf8f6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#13302d",
                color: "#9fe9de",
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {site.initials}
            </div>
            <div style={{ fontSize: 26, color: "#4c6764" }}>{site.location}</div>
          </div>
          <div style={{ marginTop: 40, fontSize: 88, fontWeight: 800, color: "#13302d", letterSpacing: "-0.03em" }}>{site.name}</div>
          <div style={{ marginTop: 10, fontSize: 38, color: "#0f8078" }}>{site.role}</div>
          <div style={{ marginTop: 18, fontSize: 28, color: "#4c6764", lineHeight: 1.4 }}>
            {`${site.taglineAccent.charAt(0).toUpperCase()}${site.taglineAccent.slice(1)} ${site.taglineEnd}`}
          </div>
        </div>

        <div style={{ display: "flex", position: "relative", width: 350, height: 430 }}>
          <div style={{ position: "absolute", left: 24, top: 18, width: 320, height: 400, borderRadius: "160px 160px 28px 28px", background: "#c6ece6" }} />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={photo} width={320} height={400} style={{ borderRadius: "160px 160px 28px 28px", border: "8px solid #ffffff", objectFit: "cover" }} />
        </div>
      </div>
    ),
    size
  );
}
