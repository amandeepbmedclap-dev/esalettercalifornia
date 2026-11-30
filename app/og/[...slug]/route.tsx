import { ImageResponse } from "next/og";
import { findPage, pages, siloLabel } from "@/lib/data";
import { SITE_NAME } from "@/lib/site";

/**
 * Auto-generated 1200x630 OG images with the page H1 and brand.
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
          background: "linear-gradient(135deg, #E5C6FF 0%, #F9F8F4 100%)",
          color: "#2B1B3D",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#595AE4" }}>
          {page.depth === 0 ? "California" : siloLabel(page.silo)}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: page.seo.h1.length > 60 ? 60 : 72,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {page.seo.h1}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 800 }}>{SITE_NAME}</div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              padding: "12px 28px",
              borderRadius: 999,
              background: "#595AE4",
              color: "white",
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
