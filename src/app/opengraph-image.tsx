import { ImageResponse } from "next/og";

export const alt = "Ben Zlatin, software engineer and product builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Bars derived from the name, eight bits per character, like the site footer.
const bits = Array.from("Ben Zlatin").flatMap((char) =>
  char.charCodeAt(0).toString(2).padStart(8, "0").split("").map(Number),
);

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
          background: "#0a0a0a",
          color: "#f3f2ee",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", height: 150, gap: 0 }}>
          {bits.map((bit, i) => (
            <div
              key={i}
              style={{ width: 13.4, height: "100%", display: "flex" }}
            >
              {bit ? <div style={{ width: 9, height: "100%", background: "#f3f2ee" }} /> : null}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 172, fontWeight: 700, letterSpacing: -9, lineHeight: 0.9 }}>
            Ben Zlatin
          </div>
          <div style={{ fontSize: 38, marginTop: 28, color: "#9b9992" }}>
            Software engineer and product builder
          </div>
        </div>
      </div>
    ),
    size,
  );
}
