import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Vivaan’s Ear Piercing Ceremony invitation, 25 December 2026 in Coimbatore";

function FlowerMark() {
  return <svg width="22" height="22" viewBox="0 0 32 32" style={{ display: "block" }}>
    <circle cx="16" cy="6" r="5" fill="#702b3a" />
    <circle cx="25" cy="13" r="5" fill="#702b3a" />
    <circle cx="21" cy="24" r="5" fill="#702b3a" />
    <circle cx="11" cy="24" r="5" fill="#702b3a" />
    <circle cx="7" cy="13" r="5" fill="#702b3a" />
    <circle cx="16" cy="15" r="4" fill="#b28a4b" />
  </svg>;
}

export default async function OpenGraphImage() {
  const artwork = await readFile(join(process.cwd(), "public/vivaan-invitation-backdrop.png"));
  const artworkData = `data:image/png;base64,${artwork.toString("base64")}`;

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#f7f0e4", fontFamily: "Georgia, serif" }}>
      <div style={{ width: "61%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "48px 42px 48px 68px", position: "relative", border: "12px solid #f7f0e4", outline: "1px solid #b28a4b" }}>
        <div style={{ position: "absolute", top: 26, left: 68, display: "flex", alignItems: "center", gap: 8 }}><FlowerMark /><div style={{ width: 32, height: 1, background: "#b28a4b" }} /><FlowerMark /></div>
        <div style={{ color: "#294536", fontFamily: "Arial, sans-serif", fontSize: 15, letterSpacing: 5, textTransform: "uppercase", marginBottom: 16 }}>With love and joy</div>
        <div style={{ color: "#702b3a", fontSize: 76, lineHeight: 0.95, letterSpacing: -2 }}>Vivaan</div>
        <div style={{ color: "#294536", fontSize: 27, lineHeight: 1.2, marginTop: 15 }}>Ear Piercing Ceremony</div>
        <div style={{ width: 350, height: 1, background: "#a68145", marginTop: 26, marginBottom: 21 }} />
        <div style={{ color: "#702b3a", fontFamily: "Arial, sans-serif", fontSize: 22, letterSpacing: 1.2 }}>25 December 2026 · 11:00 AM</div>
        <div style={{ color: "#294536", fontFamily: "Arial, sans-serif", fontSize: 17, marginTop: 11 }}>M Inn Hotel · Coimbatore</div>
        <div style={{ position: "absolute", bottom: 28, right: 38, width: 8, height: 8, borderRadius: 8, background: "#b28a4b" }} />
      </div>
      <div style={{ width: "39%", height: "100%", position: "relative", overflow: "hidden", display: "flex", background: "#f7f0e4" }}>
        <img src={artworkData} alt="" style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 68%" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, rgba(247,240,228,0.22), transparent 28%)" }} />
      </div>
    </div>,
    { ...size },
  );
}
