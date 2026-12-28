import { NextResponse, type NextRequest } from "next/server";
import blogPosts from "./data/blog-posts.json";
import sheetPages from "./data/sheet/pages.json";

const pages = [...sheetPages, ...blogPosts.map((b) => b.page)];

/**
 * Unknown slugs under a dynamic [slug]/[city] hub would otherwise stream the
 * not-found UI with a 200 status (dynamicParams is unavailable with Cache
 * Components). Rewriting them to an unmatched path yields a real 404.
 */
const DYNAMIC_HUBS = new Set(
  pages.filter((p) => /\[(slug|city)\]/.test(p.routeFile)).map((p) => p.parent as string),
);
const KNOWN = new Set(pages.map((p) => p.path));

/**
 * URL hygiene from the Technical SEO tab:
 *  - 410 Gone for retired WordPress assets (/wp-content, /wp-includes, /wp-admin,
 *    /wp-json, /feed, xmlrpc.php and ?p=/?page_id= post IDs)
 *  - old WordPress sitemap names -> /sitemap.xml (301)
 *  - 308 to the lowercase URL for any uppercase path
 * Trailing slashes are enforced by `trailingSlash: true` in next.config.ts.
 */
const GONE = /^\/(wp-content|wp-includes|wp-admin|wp-json|feed|comments\/feed)(\/|$)|^\/xmlrpc\.php$|\/feed\/?$/i;
const OLD_SITEMAPS = /^\/(sitemap_index|wp-sitemap|post-sitemap|page-sitemap)\.xml$/i;

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (GONE.test(pathname) || (pathname === "/" && (searchParams.has("p") || searchParams.has("page_id")))) {
    return new NextResponse("410 Gone", {
      status: 410,
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
    });
  }

  if (OLD_SITEMAPS.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/sitemap.xml";
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  if (pathname !== pathname.toLowerCase()) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.toLowerCase();
    return NextResponse.redirect(url, 308);
  }

  const hub = pathname.match(/^\/[^/]+\//)?.[0];
  if (hub && DYNAMIC_HUBS.has(hub) && pathname.endsWith("/") && !KNOWN.has(pathname)) {
    return NextResponse.rewrite(new URL("/_404-unknown-page/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Skip Next internals and static/OG assets.
  matcher: ["/((?!_next/static|_next/image|og/|favicon.ico).*)"],
};
