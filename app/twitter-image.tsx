import { ImageResponse } from "next/og";

export const alt = "Astrology Light For All – Vedic Astrologer in Delhi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
          padding: 80, background: "radial-gradient(circle at 30% 30%, #152121 0%, #0A1111 100%)", color: "#fff",
          border: "6px solid #C9A84C",
        }}
      >
        <div style={{ fontSize: 30, color: "#C9A84C", letterSpacing: 6 }}>ASTROLOGY LIGHT FOR ALL</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24, lineHeight: 1.1 }}>Vedic Astrologer in Delhi</div>
        <div style={{ fontSize: 42, marginTop: 20, color: "#E8C96A" }}>Free Initial Horoscope Analysis</div>
        <div style={{ fontSize: 30, marginTop: 40, color: "#cfd8d8" }}>Manjul Malhotra · Subhash Nagar · Online across India</div>
      </div>
    ),
    size
  );
}
