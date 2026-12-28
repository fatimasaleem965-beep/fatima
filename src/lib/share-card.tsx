import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "./site";

export const shareCardSize = { width: 1200, height: 630 };

const asset = (name: string) => readFile(join(process.cwd(), "src/assets", name));

const FLAME =
  "M10 34C3 32 1 24 4.5 16 6.5 11 8.8 7 10.5 0c1.4 7 3.600 11 5.400 16C19 24 16.5 32 10 34Z";

/** The picture shown when a page is shared: title on the left, painting on the right. */
export async function shareCard({ title, line, rating }: { title: string; line: string; rating?: number }) {
  const [cinzel, garamond, painting] = await Promise.all([
    asset("cinzel-500.ttf"),
    asset("eb-garamond-italic.ttf"),
    asset("share-still-life.jpg"),
  ]);

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#14100d", color: "#f3ead8" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 706,
          padding: "56px 40px 52px 64px",
        }}
      >
        <div style={{ display: "flex", fontFamily: "Cinzel", fontSize: 30, color: "#c9a25d" }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Cinzel", fontSize: title.length > 40 ? 48 : 62, lineHeight: 1.12 }}>
            {title}
          </div>
          <div style={{ marginTop: 22, fontFamily: "Garamond", fontSize: 34, lineHeight: 1.25, color: "#c9a25d" }}>
            {line}
          </div>
        </div>
        <div style={{ display: "flex", height: 46 }}>
          {rating !== undefined &&
            [1, 2, 3, 4, 5].map((n) => (
              <svg key={n} width="27" height="46" viewBox="0 0 20 34" style={{ marginRight: 14 }}>
                <path d={FLAME} fill={rating >= n ? "#f3a23a" : rating >= n - 0.5 ? "#8f5a24" : "#3a312a"} />
              </svg>
            ))}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into a PNG, not a page */}
      <img src={`data:image/jpeg;base64,${painting.toString("base64")}`} width={494} height={630} style={{ objectFit: "cover" }} />
    </div>,
    {
      ...shareCardSize,
      fonts: [
        { name: "Cinzel", data: cinzel, weight: 500, style: "normal" },
        { name: "Garamond", data: garamond, weight: 400, style: "normal" },
      ],
    },
  );
}
