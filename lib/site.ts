/**
 * Site-wide constants and client-supplied business details.
 *
 * Values marked `null` are the sheet's [CONFIRM] placeholders. While they are
 * null, the matching JSON-LD properties are omitted (never published with
 * brackets) and the UI hides the related element. Fill them in to enable.
 */
export const SITE_URL = "https://esalettercalifornia.com";
export const SITE_NAME = "ESA Letter California";
export const LOCALE = "en-US";

export const business = {
  /** Customer-support email, e.g. "support@esalettercalifornia.com". [CONFIRM] */
  email: "contact@esalettercalifornia.com" as string | null,
  /** E.164 or display phone, e.g. "+1-213-555-0100". [CONFIRM] */
  telephone: null as string | null,
  /**
   * Prices in USD. Keys match the Offer names in the sheet's pricing JSON-LD;
   * a priced key with no Offer there (the renewal) is added as a new Offer.
   * Each priced entry also shows as a card on /pricing/.
   */
  prices: {
    "ESA evaluation": "99",
    "Psychiatric service dog evaluation": "99",
    "Letter renewal": "79",
    "ESA + PSD bundle": null as string | null,
  } as Record<string, string | null>,
  /** HIPAA-compliant intake survey. Every Apply / Start evaluation button opens it. */
  intakeUrl: "https://survey.myesatherapist.com/v1?state=California" as string | null,
  physician: {
    name: "Robert Clendenin, MD",
    licenseNumber: "C 36830",
    /**
     * The sheet requires the license to be re-verified on the DCA lookup
     * (https://search.dca.ca.gov/) before it is published. Set to true after
     * verifying; until then the license number is withheld from JSON-LD/UI.
     */
    licenseVerified: false,
  },
  address: {
    streetAddress: "495 Witmer St",
    addressLocality: "Los Angeles",
    addressRegion: "CA",
    postalCode: "90017",
  },
  hours: "Mon–Sat, 9:00 AM – 6:00 PM · Sun Closed",
};

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/** Target of Apply / Start evaluation buttons: the intake survey, or /apply/ if none is set. */
export const APPLY_HREF = business.intakeUrl ?? "/apply/";

/** GA4 measurement ID (public). Loaded only after the visitor allows analytics in the consent banner. */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-13SK9Y9RWT";

/** Google Search Console HTML-tag verification token. */
export const GOOGLE_SITE_VERIFICATION = "4z2E_HUCg9-uf-xSyU0JEyemeviWEaDxwsTsXRiCHAk";
