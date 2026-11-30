import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StandardPage } from "@/components/site/page-template";
import { findPage, getChildSlugs } from "@/lib/data";
import { buildMetadata } from "@/lib/metadata";

const HUB = "/qualifying-conditions/";
const toPath = (slug: string) => `${HUB}${slug}/`;
const exists = (slug: string) => findPage(toPath(slug))?.parent === HUB;

export async function generateStaticParams() {
  return getChildSlugs(HUB).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/qualifying-conditions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return exists(slug) ? buildMetadata(toPath(slug)) : {};
}

export default async function Page({ params }: PageProps<"/qualifying-conditions/[slug]">) {
  const { slug } = await params;
  if (!exists(slug)) notFound();
  return <StandardPage path={toPath(slug)} />;
}
