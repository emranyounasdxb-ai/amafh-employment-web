import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function OpenGraph() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/logo-light-web.png"));
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#f8f7f5",
        color: "#202020",
        padding: "64px",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: "sans-serif",
      }}
    >
      <img
        alt="AMAFH Employment"
        src={`data:image/png;base64,${logo.toString("base64")}`}
        width={300}
        height={102}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 80,
          letterSpacing: -4,
          lineHeight: 1,
          fontWeight: 700,
        }}
      >
        Your next role
        <br />
        starts here.
      </div>
      <div style={{ fontSize: 28, color: "#a20b70" }}>UAE jobs. Applications you can follow.</div>
    </div>,
    size,
  );
}
