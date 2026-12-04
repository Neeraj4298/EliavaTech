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
          backgroundColor: "#05171A",
          color: "#EAF8F6",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(46, 212, 199, 0.25) 0%, transparent 55%), radial-gradient(circle at 18% 85%, rgba(209, 164, 80, 0.15) 0%, transparent 45%)",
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
                backgroundColor: "#0A2326",
                border: "1px solid #1B4448",
              }}
            >
              <div style={{ width: "32px", height: "7px", borderRadius: "2px", backgroundColor: "#D1A450" }} />
              <div style={{ width: "22px", height: "7px", borderRadius: "2px", backgroundColor: "#EAF8F6" }} />
              <div style={{ width: "32px", height: "7px", borderRadius: "2px", backgroundColor: "#EAF8F6" }} />
            </div>
            <div style={{ display: "flex", fontSize: "30px" }}>
              <span style={{ fontWeight: 700, color: "#EAF8F6" }}>Eliava</span>
              <span style={{ fontWeight: 300, color: "#8DB5B3" }}>Tech</span>
            </div>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "rgba(46, 212, 199, 0.14)",
              border: "1px solid rgba(46, 212, 199, 0.4)",
              color: "#82ECE4",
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
          <div style={{ fontSize: "26px", lineHeight: 1.45, color: "#8DB5B3" }}>
            Websites, software and AI automation that help growing businesses operate smarter.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1B4448",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#8DB5B3",
          }}
        >
          <span>Websites. Automation. Software. Support.</span>
          <span style={{ color: "#D1A450", fontWeight: 600 }}>eliavatech.com</span>
        </div>
      </div>
    ),
    size
  );
}
