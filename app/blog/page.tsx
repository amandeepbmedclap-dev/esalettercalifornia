import { cacheLife } from "next/cache";
import { StandardPage } from "@/components/site/page-template";
import { buildMetadata } from "@/lib/metadata";

const PATH = "/blog/";
export const metadata = buildMetadata(PATH);

/**
 * Blog index revalidates daily (Cache Components equivalent of revalidate = 86400).
 * The blueprint has no posts yet. When posts exist, list them here and paginate
 * as /blog/page/2/ with a self-referencing canonical and a unique title.
 */
export default async function Page() {
  "use cache";
  cacheLife("days");
  return (
    <StandardPage path={PATH}>
      <section>
        <p className="rounded-[28px] border border-[#2B1B3D]/8 bg-white p-6 font-medium text-[#2B1B3D]/80 shadow-[0_8px_24px_-12px_rgba(43,27,61,0.12)] md:p-8">
          New articles are on the way. Until then, explore our guides from the menu above.
        </p>
      </section>
    </StandardPage>
  );
}
