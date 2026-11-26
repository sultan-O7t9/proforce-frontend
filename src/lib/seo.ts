import { PRODUCTS, SITE } from "@/lib/site";

/** Absolute URL on the production domain. */
export const absoluteUrl = (path: string) => new URL(path, SITE.url).href;

export const DEFAULT_OG_IMAGE = "/images/products/product-apex-flagship.webp";

export const HOME_SEO = {
  title: "PROFORCE PPF | Clear, Satin Matte & Color Protection Film",
  description:
    "Explore PROFORCE Paint Protection Film by ONEFILM PPF LLC. 7.5-mil & 8.5-mil Clear, Satin Matte, and Color PPF with EVOCOAT™, ART TECHNOLOGY™, and self-healing.",
  ogDescription:
    "Engineered with 8.5-mil & 7.5-mil impact armor, EVOCOAT TECHNOLOGY™ nano-ceramic gloss, Satin Matte stealth finish, and ART TECHNOLOGY™ Color PPF.",
  twitterDescription:
    "7.5-mil & 8.5-mil Clear, Satin Matte, and Color PPF with EVOCOAT™ ceramic gloss and heat-activated self-healing.",
  keywords:
    "PROFORCE PPF, ONEFILM PPF LLC, Paint Protection Film, EVOCOAT Technology, ART Technology Color PPF, Satin Matte PPF, 8.5 mil PPF, Self-Healing PPF",
} as const;

export const PAGE_SEO = {
  installers: {
    title: "Find an Authorized PROFORCE PPF Installer Near You",
    description:
      "Locate a certified PROFORCE Paint Protection Film installer near you. Authorized installation ensures flawless application and full PROFORCE warranty coverage.",
  },
  dealerPortal: {
    title: "PROFORCE Dealer Portal | Authorized Installers & Dealers",
    description:
      "Access the PROFORCE PPF Dealer Portal to manage warranty registrations, submit claims, order film rolls, or apply to join our authorized installer network.",
  },
  terms: {
    title: "Terms & Conditions | PROFORCE PPF (ONEFILM PPF LLC)",
    description:
      "Read the official Terms & Conditions for PROFORCE PPF by ONEFILM PPF LLC, covering authorized installation, warranty policies, and distributor terms.",
  },
  privacy: {
    title: "Privacy Policy | PROFORCE PPF (ONEFILM PPF LLC)",
    description:
      "Learn how PROFORCE (ONEFILM PPF LLC) collects, uses, and safeguards your data across website inquiries, warranty registrations, and the Dealer Portal.",
  },
  support: {
    title: "Warranty & Support | PROFORCE PPF",
    description:
      "Register, verify, or get support for your PROFORCE Paint Protection Film warranty, or contact the PROFORCE support team.",
  },
} as const;

const ORG_ID = absoluteUrl("/#organization");

/** Plain WebPage schema for subpages, published by the Organization. */
export const webPageJsonLd = (
  page: { title: string; description: string },
  path: string,
) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: page.title,
  url: absoluteUrl(path),
  description: page.description,
  publisher: { "@id": ORG_ID },
});

// Lineup order used in the homepage ItemList schema
const LINEUP_ORDER = [
  "apex-flagship",
  "apex-seven",
  "phantom-plus",
  "phantom",
  "phantom-five",
  "phantom-satin",
  "color-ppf",
];
const lineup = LINEUP_ORDER.map((slug) =>
  PRODUCTS.find((p) => p.slug === slug),
).filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));

export const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "PROFORCE",
      legalName: SITE.legalName,
      alternateName: "PROFORCE Paint Protection Film",
      url: absoluteUrl("/"),
      logo: absoluteUrl("/images/icons/proforce-logo-dark-1.svg"),
      description:
        "PROFORCE, a product of ONEFILM PPF LLC, manufactures automotive Paint Protection Films (PPF), Satin Matte PPF, and Color PPF in 7.5-mil and 8.5-mil thicknesses featuring EVOCOAT TECHNOLOGY™ nano-ceramic topcoats, ART TECHNOLOGY™ repositioning, and heat-activated self-healing.",
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      url: absoluteUrl("/"),
      name: "PROFORCE Paint Protection Film",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "ItemList",
      "@id": absoluteUrl("/#product-lineup"),
      name: "PROFORCE Paint Protection Film Product Lineup",
      numberOfItems: lineup.length,
      itemListElement: lineup.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: absoluteUrl(`/products/${p.slug}`),
      })),
    },
    {
      "@type": "FAQPage",
      "@id": absoluteUrl("/#faq"),
      mainEntity: [
        {
          q: "What makes PROFORCE Paint Protection Film different?",
          a: "PROFORCE PPF offers a complete 7-film lineup in 7.5-mil and 8.5-mil thicknesses, featuring proprietary EVOCOAT TECHNOLOGY™ nano-ceramic gloss, active heat-activated self-healing, stealth Satin Matte protection, and Color PPF with ART TECHNOLOGY™ (Advanced Repositioning Technology) for stretch-free alignment.",
        },
        {
          q: "What thicknesses are available in PROFORCE PPF?",
          a: "PROFORCE offers 8.5-mil heavy-duty films (Apex Flagship, Apex Seven, and Phantom+) and 7.5-mil everyday and specialty films (Phantom, Phantom Five, Satin Matte, and Color PPF).",
        },
        {
          q: "How is PROFORCE Color PPF better than standard vinyl wrap?",
          a: "Unlike standard vinyl wraps, Proforce Color PPF (PFC7-60-50) is a 7.5-mil polyurethane film with ART TECHNOLOGY™ that delivers a deep, paint-like high-gloss finish while actively stopping stone chips and self-healing light wash swirls with heat.",
        },
        {
          q: "What are the warranty terms and requirements for PROFORCE PPF?",
          a: "PROFORCE offers tiered warranties across its lineup: 10 years for Apex Flagship, 7 years for Apex Seven, 6 years for Phantom+ and Phantom, and 5 years for Phantom Five, Satin Matte, and Color PPF. Warranties cover cracking, bubbling, delamination, and yellowing under normal use when installed by an authorized PROFORCE installer with original proof of purchase and installation.",
        },
      ].map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const productJsonLd = (product: (typeof PRODUCTS)[number]) => ({
  "@context": "https://schema.org/",
  "@type": "Product",
  name: `${product.title} Paint Protection Film`,
  sku: product.sku,
  mpn: product.sku,
  slogan: product.descriptionTitle,
  image: [absoluteUrl(product.image)],
  description: product.description,
  category: "Automotive Paint Protection Film (PPF)",
  material: "Aliphatic Polyurethane (TPU)",
  brand: { "@type": "Brand", name: "PROFORCE" },
  manufacturer: { "@type": "Organization", name: SITE.legalName },
  url: absoluteUrl(`/products/${product.slug}`),
  additionalProperty: [
    { name: "Film Thickness", value: product.thickness },
    { name: "Warranty", value: capitalize(product.warranty) },
    { name: "Roll Dimensions", value: "60 in x 50 ft" },
    { name: "Technology", value: product.technology.heading },
    {
      name: "Installation Requirement",
      value: "Authorized Proforce Installer Required",
    },
    ...product.features.map((f) => ({ name: f.title, value: f.description })),
  ].map((p) => ({ "@type": "PropertyValue", ...p })),
});
