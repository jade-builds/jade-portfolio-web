import { ImageResponse } from "next/og";

export const alt = "Jaewon Lim — Backend · Platform · AI-Native Engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#FAF9F6",
          color: "#1C1B18",
          padding: "64px 72px",
          border: "1px solid #DBD5C9",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #DBD5C9",
            paddingBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "18px",
              letterSpacing: "0.14em",
              color: "#1F4E46",
              textTransform: "uppercase",
            }}
          >
            <span>BACKEND · PLATFORM · AI-NATIVE ENGINEER</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "18px",
              color: "#5E5B53",
            }}
          >
            <span>Jaewon Lim</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            marginTop: "24px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "52px",
              lineHeight: 1.2,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#1C1B18",
            }}
          >
            <span>Designing Request Boundaries &amp; Data Integrity for Production Scale.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              lineHeight: 1.5,
              color: "#5E5B53",
            }}
          >
            <span>
              FinTech (5y 8m) · MLOps &amp; Smart Factory (2y 6m) · Automotive HMI PL (1y)
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#F2EFE9",
            border: "1px solid #DBD5C9",
            padding: "20px 28px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "20px",
              color: "#1C1B18",
            }}
          >
            <span style={{ color: "#1F4E46" }}>12 Engineering Cases</span>
            <span style={{ color: "#DBD5C9" }}>|</span>
            <span style={{ color: "#A64B2A" }}>Verified Metrics &amp; Boundaries</span>
            <span style={{ color: "#DBD5C9" }}>|</span>
            <span style={{ color: "#5E5B53" }}>Daily CS Deep-Dives</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "18px",
              color: "#1F4E46",
            }}
          >
            <span>/projects · /blog</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
