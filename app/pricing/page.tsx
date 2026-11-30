import { StandardPage } from "@/components/site/page-template";
import { buildMetadata } from "@/lib/metadata";
import { business } from "@/lib/site";

const PATH = "/pricing/";
export const metadata = buildMetadata(PATH);

/** Price cards appear once prices are confirmed in lib/site.ts (also fills the Offer schema). */
export default function Page() {
  const offers = Object.entries(business.prices).filter(
    (entry): entry is [string, string] => Boolean(entry[1]),
  );
  return (
    <StandardPage path={PATH}>
      {offers.length > 0 && (
        <section aria-labelledby="prices-heading">
          <h2 id="prices-heading" className="mb-6 text-2xl font-black md:text-3xl">
            Evaluation fees
          </h2>
          <ul className="grid gap-5 sm:grid-cols-3">
            {offers.map(([name, price]) => (
              <li key={name} className="product-card p-6 text-center">
                <p className="font-extrabold">{name}</p>
                <p className="mt-3 text-4xl font-black text-[#595AE4]">${price}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </StandardPage>
  );
}
