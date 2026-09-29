import { ImageResponse } from "next/og";
import { PROPERTY } from "./lib/property";

export const alt = PROPERTY.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #065f46 0%, #16a34a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, opacity: 0.85 }}>Rumah Dijual</div>
        <div style={{ fontSize: 72, fontWeight: 700, marginTop: 16, lineHeight: 1.1 }}>
          Rumah Murah di Citayam, Bojonggede
        </div>
        <div style={{ fontSize: 34, marginTop: 24, opacity: 0.95 }}>
          Andalusia Cluster No. A2 · SHM · Bisa Masuk Mobil
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: 48,
            gap: 24,
            fontSize: 40,
            fontWeight: 700,
          }}
        >
          <span style={{ background: "white", color: "#065f46", padding: "12px 28px", borderRadius: 16 }}>
            {`Rp ${(PROPERTY.priceSale / 1_000_000).toLocaleString("id-ID")} Juta`}
          </span>
          <span style={{ fontSize: 32, fontWeight: 400, opacity: 0.9 }}>Bisa Nego</span>
        </div>
      </div>
    ),
    size,
  );
}
