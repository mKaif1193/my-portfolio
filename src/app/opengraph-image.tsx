import { ImageResponse } from "next/og";
import { DATA } from "@/data/Resume";
import { paper } from "@/lib/tokens";

// Edge runtime: the Node build of next/og in Next 14.2.13 fails to load its
// bundled font on Windows ("Invalid URL"). The edge build works everywhere.
export const runtime = "edge";
export const alt = DATA.home.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Bundled subsets (printable ASCII plus · and ©) of the site fonts.
// Each path is a static string so the bundler includes the file.
const loadFont = (url: URL) => fetch(url).then((res) => res.arrayBuffer());

export default async function OpengraphImage() {
  const [body, heading] = await Promise.all([
    loadFont(new URL("./_og-fonts/Inter-Regular.ttf", import.meta.url)),
    loadFont(new URL("./_og-fonts/InterTight-Bold.ttf", import.meta.url)),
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
          background: paper.bg,
          color: paper.ink,
          borderBottom: `12px solid ${paper.ink}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: 12,
            padding: "10px 20px",
            borderRadius: 999,
            border: `2px solid ${paper["border-strong"]}`,
            background: paper.surface,
            color: paper["text-muted"],
            fontSize: 24,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: paper.success,
            }}
          />
          {DATA.home.badge}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            fontFamily: "Inter Tight",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            maxWidth: 1000,
          }}
        >
          {DATA.home.headline}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 28,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontWeight: 700,
            fontFamily: "Inter Tight", color: paper.ink }}>{DATA.name}</div>
            <div style={{ color: paper["text-muted"] }}>{DATA.role}</div>
          </div>
          <div style={{ color: paper.accent }}>{domain}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: body, weight: 400, style: "normal" },
        { name: "Inter Tight", data: heading, weight: 700, style: "normal" },
      ],
    }
  );
}
