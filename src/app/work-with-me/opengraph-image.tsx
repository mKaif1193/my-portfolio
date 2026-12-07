import { ImageResponse } from "next/og";
import { DATA } from "@/data/Resume";
import { night } from "@/lib/tokens";

// Edge runtime: the Node build of next/og in Next 14.2.13 fails to load its
// bundled font on Windows ("Invalid URL"). The edge build works everywhere.
export const runtime = "edge";
export const alt = DATA.founders.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Bundled subsets (printable ASCII plus · and ©) of the site fonts.
// Each path is a static string so the bundler includes the file.
const loadFont = (url: URL) => fetch(url).then((res) => res.arrayBuffer());

export default async function OpengraphImage() {
  const [body, heading] = await Promise.all([
    loadFont(new URL("../_og-fonts/Inter-Regular.ttf", import.meta.url)),
    loadFont(new URL("../_og-fonts/SpaceGrotesk-Bold.ttf", import.meta.url)),
  ]);

  const domain = DATA.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "Inter",
          background: night.bg,
          color: night.text,
          borderBottom: `12px solid ${night.amber}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: night.amber,
              color: night["on-amber"],
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            fontFamily: "Space Grotesk",
            }}
          >
            {DATA.initials}
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, fontFamily: "Space Grotesk" }}>{DATA.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 24,
              color: night.amber,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {DATA.founders.eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 80,
              fontWeight: 700,
            fontFamily: "Space Grotesk",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            {DATA.founders.headline.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            color: night["text-muted"],
          }}
        >
          <div>{DATA.founders.trustLine}</div>
          <div style={{ color: night.amber }}>{domain}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: body, weight: 400, style: "normal" },
        { name: "Space Grotesk", data: heading, weight: 700, style: "normal" },
      ],
    }
  );
}
