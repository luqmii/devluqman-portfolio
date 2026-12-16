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
          backgroundColor: "#FFFFFF",
          padding: "64px",
          color: "#171717",
          backgroundImage:
            "radial-gradient(circle at 88% 15%, rgba(37, 99, 235, 0.12), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            DL
          </div>
          <div style={{ fontSize: "28px", fontWeight: 800, display: "flex" }}>
            <span style={{ color: "#171717" }}>Dev</span>
            <span style={{ color: "#2563EB" }}>Luqman</span>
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
              color: "#171717",
            }}
          >
            I Build Websites That Help Businesses Grow.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#52525B",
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
            borderTop: "1px solid #E5E7EB",
            paddingTop: "24px",
            fontSize: "20px",
          }}
        >
          <div style={{ color: "#2563EB", fontWeight: 700 }}>
            1+ Year Experience • Available for Freelance Work
          </div>
          <div style={{ color: "#52525B" }}>dolphinkhan698@gmail.com</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
