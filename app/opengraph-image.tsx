import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 88,
          background: "#ffffff",
          color: "#10252e",
        }}
      >
        <div style={{ display: "flex", fontSize: 84, color: "#087ea4" }}>
          {"<Alejandro Barnola />"}
        </div>
        <div style={{ display: "flex", fontSize: 48, marginTop: 28 }}>
          Software Engineer
        </div>
        <div
          style={{ display: "flex", fontSize: 34, marginTop: 20, color: "#48606b" }}
        >
          React, TypeScript and Node.js
        </div>
      </div>
    ),
    size,
  );
}
