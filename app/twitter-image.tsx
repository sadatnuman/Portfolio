import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "MD. Nazmus Sadat Numan, Associate Software Engineer at Byte Innovations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "assets/og-photo.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "linear-gradient(135deg, #0b1020 0%, #121a33 100%)", color: "#F5F7FB" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 70px" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1, letterSpacing: -1 }}>MD. Nazmus</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1, letterSpacing: -1 }}>Sadat Numan</div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 40, fontSize: 34 }}>
            <div style={{ width: 20, height: 20, borderRadius: 10, background: "#4F8CFF", marginRight: 16 }} />
            Associate Software Engineer
          </div>
          <div style={{ marginTop: 8, fontSize: 34, color: "#5AA9FF" }}>Byte Innovations, Dhaka</div>
          <div style={{ marginTop: 36, fontSize: 24, color: "#A9B4C8" }}>
            Next.js · NestJS · Laravel · PostgreSQL · MongoDB
          </div>
        </div>
        <img src={src} width={420} height={630} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    size,
  );
}
