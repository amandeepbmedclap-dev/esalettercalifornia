import { ImageResponse } from "next/og";
import { findPage, pages, siloLabel } from "@/lib/data";
import { SITE_NAME } from "@/lib/site";

/**
 * Auto-generated 1200x630 OG images styled in the Medora palette (#F3F1EB / #0A0A0A / #C0F85F).
 * /og/home.png -> "/", /og/esa-letter/california-esa-law-ab-468.png -> that page.
 */
const toPath = (slug: string[]) => {
  const joined = slug.join("/").replace(/\.png$/, "");
  return joined === "home" ? "/" : `/${joined}/`;
};

export async function generateStaticParams() {
  return pages.map((p) => ({
    slug: (p.path === "/" ? "home" : p.path.slice(1, -1)).concat(".png").split("/"),
  }));
}

export async function GET(_req: Request, { params }: RouteContext<"/og/[...slug]">) {
  const { slug } = await params;
  const page = findPage(toPath(slug));
  if (!page || !slug.at(-1)?.endsWith(".png")) {
    return new Response("Not found", { status: 404 });
  }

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
          background: "#F3F1EB",
          color: "#0A0A0A",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 24,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            color: "#4D4D4D",
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#C0F85F",
              display: "flex",
            }}
          />
          {page.depth === 0 ? "California Telehealth" : siloLabel(page.silo)}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: page.seo.h1.length > 60 ? 58 : 70,
            fontWeight: 500,
            lineHeight: 1.08,
            letterSpacing: "-0.04em",
          }}
        >
          {page.seo.h1}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 500, letterSpacing: "-0.02em" }}>
            {SITE_NAME}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 500,
              padding: "14px 30px",
              borderRadius: 999,
              background: "#C0F85F",
              color: "#0A0A0A",
            }}
          >
            esalettercalifornia.com
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
