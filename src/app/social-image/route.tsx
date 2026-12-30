import { ImageResponse } from "next/og";

const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#f8f8f5",
        color: "#171a1c",
        padding: 64,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "2px solid #dde2df",
          paddingBottom: 25,
        }}
      >
        <svg width="90" height="50" viewBox="0 0 70 40">
          <path
            d="M3 5l9 13 9-13M12 18v17M27 35V5h10c12 0 12 16 0 16H27m10 0 12 14M51 35V5h9c11 0 11 16 0 16h-9"
            fill="none"
            stroke="#00685f"
            strokeWidth="3.5"
          />
        </svg>
        <span style={{ fontSize: 24 }}>SOFTWARE ENGINEER / UNITED STATES</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 88, letterSpacing: -5 }}>Yasesvi</span>
        <span style={{ fontSize: 88, letterSpacing: -5 }}>Reddy Pebbeti.</span>
      </div>
      <div style={{ display: "flex", fontSize: 27, color: "#00685f" }}>
        Web applications. Data pipelines. Machine learning.
      </div>
    </div>,
    size,
  );
}
export const dynamic = "force-static";
