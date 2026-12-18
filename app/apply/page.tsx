import { ApplyReadinessCard } from "@/components/site/apply-readiness";
import { StandardPage } from "@/components/site/page-template";
import { buildMetadata } from "@/lib/metadata";
import { business } from "@/lib/site";

const PATH = "/apply/";
export const metadata = buildMetadata(PATH);

/**
 * Intake and payment must run on a HIPAA-compliant processor (Technical SEO tab),
 * so this page hands off to `business.intakeUrl` instead of collecting PHI here.
 */
export default function Page() {
  return (
    <StandardPage path={PATH}>
      <ApplyReadinessCard intakeUrl={business.intakeUrl} />
    </StandardPage>
  );
}
