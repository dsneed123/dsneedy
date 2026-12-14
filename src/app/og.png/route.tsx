import { ImageResponse } from "next/og";
import { TARS_HEAD_SVG } from "@/components/mascot/TarsHead";

// Served as a real /og.png file (GitHub Pages sets content types by file extension).
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export function GET() {
  const tars = `data:image/svg+xml;base64,${Buffer.from(TARS_HEAD_SVG).toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f7fafc",
          position: "relative",
          color: "#14233a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: -250, right: -170, width: 600, height: 600, borderRadius: 300, background: "#dcefff" }} />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
          <div style={{ fontSize: 30, color: "#56677d", letterSpacing: 2 }}>DAVIS SNEED</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.04, marginTop: 24 }}>
            Building the future of intelligent machines.
          </div>
          <div style={{ fontSize: 30, color: "#3d4f66", marginTop: 28 }}>Robot learning · AI agents · Automation</div>
        </div>
        {/* ImageResponse renders plain <img>; next/image does not apply here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={tars} width={300} height={270} alt="" style={{ position: "relative" }} />
      </div>
    ),
    size,
  );
}
