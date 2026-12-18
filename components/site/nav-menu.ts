/** Site navigation shared by the desktop dropdowns and the mobile menu. */

export type MenuLink = { href: string; label: string; description: string };
export type MenuEntry =
  | { kind: "link"; href: string; label: string }
  | { kind: "group"; key: string; label: string; links: MenuLink[] };

/**
 * Compact desktop menu: related pages grouped into dropdowns so the bar
 * shows five entries instead of ten. Labels for sheet-driven pages come
 * from the sheet (`items`); the description lines are fixed here.
 */
export const MENU: MenuEntry[] = [
  {
    kind: "group",
    key: "letters",
    label: "Letters",
    links: [
      { href: "/esa-letter/", label: "ESA Letter", description: "Housing protection for your emotional support animal" },
      { href: "/psychiatric-service-dog/", label: "Service Dog Letter", description: "Documentation for task-trained psychiatric service dogs" },
      { href: "/qualifying-conditions/", label: "Qualifying Conditions", description: "Conditions that may support an ESA or PSD letter" },
      { href: "/esa-vs-psd/", label: "ESA vs. Service Dog", description: "Compare rights, training and documentation" },
    ],
  },
  {
    kind: "group",
    key: "rights",
    label: "Your Rights",
    links: [
      { href: "/housing/", label: "Housing Rights", description: "No-pet leases, pet fees, HOAs and campus housing" },
      { href: "/travel/", label: "Travel", description: "Airlines, public transit and travelling with your animal" },
      { href: "/locations/", label: "Locations", description: "Telehealth care in cities across California" },
    ],
  },
  { kind: "link", href: "/how-it-works/", label: "How It Works" },
  { kind: "link", href: "/pricing/", label: "Pricing" },
  {
    kind: "group",
    key: "resources",
    label: "Resources",
    links: [
      { href: "/faq/", label: "FAQ", description: "Answers to common California ESA questions" },
      { href: "/blog/", label: "Articles & Insights", description: "Guides on ESA law, housing and service dogs" },
      { href: "/about/", label: "About Us", description: "Our physician, standards and license details" },
      { href: "/contact/", label: "Contact", description: "Get in touch with our care team" },
    ],
  },
];
