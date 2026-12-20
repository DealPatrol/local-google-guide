import { ImageResponse } from "next/og";

export const alt = "Land your first Google review client without cold calling: a free 5-step playbook";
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
          justifyContent: "space-between",
          background: "#0f1419",
          color: "#f3f6fa",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#3ecf8e", fontWeight: 700 }}>
          Local Google Guide · Free 5-step playbook
        </div>
        <div style={{ display: "flex", fontSize: 72, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 1000 }}>
          Land your first Google review client without cold calling.
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#9aa8b8" }}>
          Local Guide badge → free spotlight → review reactivation
        </div>
      </div>
    ),
    size,
  );
}
