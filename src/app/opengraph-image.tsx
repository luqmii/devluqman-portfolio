import { ImageResponse } from "next/og";

export const alt = "DevLuqman — Muhammad Luqman Full-Stack Web Developer";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080A0D",
          padding: "64px",
          color: "#F8FAFC",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(245, 185, 27, 0.18), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#11151B",
              border: "2px solid #F5B91B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 800,
              color: "#F5B91B",
            }}
          >
            DL
          </div>
          <div style={{ fontSize: "28px", fontWeight: 700, display: "flex" }}>
            <span>Dev</span>
            <span style={{ color: "#F5B91B" }}>Luqman</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.12,
              maxWidth: "920px",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            I Build Websites That Help Businesses Grow.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#A1A1AA",
              maxWidth: "850px",
            }}
          >
            Muhammad Luqman • Full-Stack Web Developer • Next.js, TypeScript &amp; Tailwind CSS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: "20px",
          }}
        >
          <div style={{ color: "#F5B91B", fontWeight: 700 }}>
            1+ Year Experience • Available for Freelance Work
          </div>
          <div style={{ color: "#A1A1AA" }}>dolphinkhan698@gmail.com</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
