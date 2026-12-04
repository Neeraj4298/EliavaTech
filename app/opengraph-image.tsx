import { ImageResponse } from "next/og";

export const alt = "EliavaTech | Building What's Next.";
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
          backgroundColor: "#0C0B09",
          color: "#F5EFE3",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 14% 18%, rgba(122, 31, 51, 0.28) 0%, transparent 55%), radial-gradient(circle at 86% 84%, rgba(214, 174, 94, 0.18) 0%, transparent 48%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                padding: "12px",
                borderRadius: "12px",
                backgroundColor: "#141210",
                border: "1px solid #2E2A23",
              }}
            >
              <div style={{ width: "32px", height: "7px", borderRadius: "2px", backgroundColor: "#D6AE5E" }} />
              <div style={{ width: "22px", height: "7px", borderRadius: "2px", backgroundColor: "#F5EFE3" }} />
              <div style={{ width: "32px", height: "7px", borderRadius: "2px", backgroundColor: "#F5EFE3" }} />
            </div>
            <div style={{ display: "flex", fontSize: "30px" }}>
              <span style={{ fontWeight: 700, color: "#F5EFE3" }}>Eliava</span>
              <span style={{ fontWeight: 300, color: "#A59D8D" }}>Tech</span>
            </div>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "rgba(214, 174, 94, 0.14)",
              border: "1px solid rgba(214, 174, 94, 0.4)",
              color: "#F2D7A4",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Digital solutions for growing businesses
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            Building What&apos;s Next.
          </div>
          <div style={{ fontSize: "26px", lineHeight: 1.45, color: "#A59D8D" }}>
            Websites, software and AI automation that help growing businesses operate smarter.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #2E2A23",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#A59D8D",
          }}
        >
          <span>Websites. Automation. Software. Support.</span>
          <span style={{ color: "#D6AE5E", fontWeight: 600 }}>eliavatech.com</span>
        </div>
      </div>
    ),
    size
  );
}
