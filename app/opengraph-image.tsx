import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const logo = readFileSync(join(process.cwd(), "public/brand/yevo/yevo-horizontal-lima.svg"));
  const src = `data:image/svg+xml;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#12140F",
          color: "#F6F8EF",
        }}
      >
        <img src={src} width={600} height={184} alt="Yevo" />
        <div style={{ marginTop: 56, fontSize: 52, fontWeight: 700 }}>
          Próximamente en Ciudad Acuña
        </div>
      </div>
    ),
    size,
  );
}
