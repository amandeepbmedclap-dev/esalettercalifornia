import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StandardPage } from "@/components/site/page-template";
import { findPage, getChildSlugs } from "@/lib/data";
import { buildMetadata } from "@/lib/metadata";

const HUB = "/psychiatric-service-dog/";
const toPath = (slug: string) => `${HUB}${slug}/`;
const exists = (slug: string) => findPage(toPath(slug))?.parent === HUB;

/**
 * Every valid slug is prerendered by generateStaticParams, so a navigation only
 * waits for a static page. Allowing it to block keeps notFound() returning a real
 * 404 for unknown slugs (dynamicParams is unavailable with Cache Components),
 * instead of streaming a soft 404 from inside a Suspense boundary.
 */
export const instant = false;

export async function generateStaticParams() {
  return getChildSlugs(HUB).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/psychiatric-service-dog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return exists(slug) ? buildMetadata(toPath(slug)) : {};
}

export default async function Page({ params }: PageProps<"/psychiatric-service-dog/[slug]">) {
  const { slug } = await params;
  if (!exists(slug)) notFound();
  return <StandardPage path={toPath(slug)} />;
}
