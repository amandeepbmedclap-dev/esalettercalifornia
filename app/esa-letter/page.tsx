import { StandardPage } from "@/components/site/page-template";
import { buildMetadata } from "@/lib/metadata";

const PATH = "/esa-letter/";
export const metadata = buildMetadata(PATH);

export default function Page() {
  return <StandardPage path={PATH} />;
}
