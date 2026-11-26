import IconFacebook from "@/components/icons/IconFacebook.astro";
import IconInstagram from "@/components/icons/IconInstagram.astro";
import IconTiktok from "@/components/icons/IconTiktok.astro";
import IconYoutube from "@/components/icons/IconYoutube.astro";
import PhantomBg from "@/assets/img/products/bg-phantom.png";
import PhantomPlusBg from "@/assets/img/products/bg-phantom-plus.png";
import PhantomSatinBg from "@/assets/img/products/bg-phantom-satin.png";
import PhantomFiveBg from "@/assets/img/products/bg-phantom-five.png";
import ApexFlagshipBg from "@/assets/img/products/bg-apex-flagship.png";
import ApexSevenBg from "@/assets/img/products/bg-apex-seven.png";
import ColorPPFBg from "@/assets/img/products/bg-color-ppf.png";
import IconResistance from "@/components/icons/products/features/IconResistance.astro";
import IconProtection from "@/components/icons/products/features/IconProtection.astro";
import IconHealing from "@/components/icons/products/features/IconHealing.astro";
import IconHydrophobic from "@/components/icons/products/features/IconHydrophobic.astro";

export const SITE = {
  name: "PROFORCE PPF",
  legalName: "ONEFILM PPF LLC",
  description:
    "Explore PROFORCE Paint Protection Film by ONEFILM PPF LLC. 7.5-mil & 8.5-mil Clear, Satin Matte, and Color PPF with EVOCOAT™, ART TECHNOLOGY™, and self-healing.",
  url: "https://proforceppf.com",
} as const;

/**
 * Warranty, verification and dealer portals are offline while the backend is
 * upgraded. Flip to true to remove the notices and re-enable the form buttons.
 */
export const PORTALS_LIVE = false;

export const BREAKPOINTS = {
  md: 768,
} as const;

export const ROUTES = {
  HOME: { id: "1", name: "Proforce Home", href: "/" },
  PRODUCTS: (productSlug: string, productName: string) => ({
    id: "2" + productSlug,
    name: productName,
    href: "/products/" + productSlug,
  }),
  INSTALLERS: { id: "3", name: "Find Installers", href: "/installers" },
  PRIVACY: { id: "4", name: "Privacy Policy", href: "/privacy-policy" },
  TERMS: { id: "5", name: "Terms & Conditions", href: "/terms" },
  SUPPORT: { id: "6", name: "Warranty & Support", href: "/support" },
  DEALER_LOGIN: { id: "7", name: "Dealer Portal", href: "/dealer/login" },
  DEALER_FORGOT_PASSWORD: {
    id: "8",
    name: "Dealer Portal Login - Forgot Password?",
    href: "/dealer/forgot-password",
  },
  DEALER_REGISTER: {
    id: "9",
    name: "Dealer Portal - Become a Patner",
    href: "/dealer/register",
  },
} as const;
export const NAV_LINKS = [
  { ...ROUTES.SUPPORT },
  { ...ROUTES.DEALER_LOGIN },
] as const;

export const FOOTER_LINKS = [
  { id: 1, name: "ONEFILM USA", href: "https://onefilmusa.com/" },
  { ...ROUTES.PRIVACY },
  { ...ROUTES.TERMS },
];

export const SOCIAL_LINKS = [
  { id: 1, name: "Facebook", icon: IconFacebook, href: "" },
  { id: 1, name: "Instagram", icon: IconInstagram, href: "" },
  { id: 1, name: "Youtube", icon: IconYoutube, href: "" },
  { id: 1, name: "Tiktok", icon: IconTiktok, href: "" },
];

interface LegalInfoInterface {
  id: number;
  heading: string;
  description: string;
  bullets?: { id: number; heading: string; description: string }[];
  postDesc?: string;
}

export const PRIVACY_POLICY: LegalInfoInterface[] = [
  {
    id: 1,
    heading: "Introduction",
    description:
      "At Proforce a product of ONEFILM PPF LLC., protecting your privacy is important to us. This Privacy Policy explains how we collect, use, share, and safeguard your information when you visit our website, submit inquiries, register or claim a warranty, or use our Dealer Portal.",
  },
  {
    id: 2,
    heading: "Information We Collect",
    description: "We collect information in two primary ways:",
    bullets: [
      {
        id: 1,
        heading: "Information You Provide Directly",
        description:
          " Name, email address, phone number, business details, account credentials, and proof-of-purchase or installation details when you submit inquiries, register or submit warranty claims, use the Dealer Portal, or apply to join our distributor or installer network.",
      },
      {
        id: 2,
        heading: "Automatically Collected Information",
        description:
          " Technical and usage data such as IP address, browser type, device information, pages visited, and site interaction data collected through cookies and similar technologies to operate and improve our website.",
      },
    ],
  },
  {
    id: 3,
    heading: "How We Use Your Data",
    description: "We use the information we collect to:",
    bullets: [
      {
        id: 1,
        heading: "",
        description:
          "Respond to your inquiries, process warranty claims, and manage Dealer Portal accounts and distributor/installer applications.",
      },
      {
        id: 2,
        heading: "",
        description:
          "Operate, maintain, and improve the performance of our website and our Paint Protection Film (PPF) products and services.",
      },
      {
        id: 3,
        heading: "",
        description:
          "Send important administrative or policy updates, as well as product updates where permitted by law (you may opt out of promotional communications at any time via the unsubscribe link or by contacting us).",
      },
      {
        id: 4,
        heading: "",
        description:
          "Protect against fraud, enforce our Terms and Conditions, and comply with legal obligations.",
      },
    ],
  },
  {
    id: 4,
    heading: "Data Sharing and Protection",
    description:
      "We do not sell your personal information. We may share your information only with:",
    bullets: [
      {
        id: 1,
        heading: "",
        description:
          "Our parent company, affiliates, authorized installers/distributors, and trusted service providers (such as website hosting, analytics, and support tools) as needed to fulfill your requests and operate our business.",
      },
      {
        id: 2,
        heading: "",
        description:
          "Legal authorities or regulators when required by law, subpoena, or to protect our legal rights.",
      },
      {
        id: 3,
        heading: "",
        description:
          "Successors in the event of a merger, acquisition, or asset sale.",
      },
    ],
    postDesc:
      "We implement commercially reasonable, industry-standard security measures designed to protect your personal information from unauthorized access. However, no method of internet transmission or electronic storage is 100% secure, and we cannot guarantee absolute security.",
  },
  {
    id: 5,
    heading: "Cookies and Tracking",
    description:
      "We use cookies and similar technologies to enhance site functionality and analyze website traffic. You can control or disable cookies through your browser settings, though some website features may not function properly without them.",
  },
  {
    id: 6,
    heading: "Data Retention and Your Rights",
    description:
      "We retain personal information only for as long as necessary to fulfill the purposes described in this policy, honor product warranties, or meet legal, accounting, and reporting requirements. Subject to applicable law and legitimate retention obligations, you may request to access, correct, update, or delete your personal information, or opt out of marketing emails.",
  },
  {
    id: 7,
    heading: "Children's Privacy",
    description:
      "Our website and products are not directed to individuals under the age of 16, and we do not knowingly collect personal information from children.",
  },
  {
    id: 8,
    heading: "Changes to This Policy",
    description:
      "We may update this Privacy Policy periodically. Any changes will be posted on this page with an updated effective date.",
  },
  {
    id: 9,
    heading: "Contact Us",
    description:
      "For any privacy-related questions or data requests, please contact us through the dedicated support or contact form on our website.",
  },
] as const;

export const TERMS: LegalInfoInterface[] = [
  {
    id: 1,
    heading: "Introduction",
    description:
      "Welcome to Proforce a product of ONEFILM PPF LLC. These Terms and Conditions govern your use of the Proforce website and the purchase or use of our Paint Protection Film (PPF) products and services. By accessing our website or engaging with our business, you agree to be bound by these terms. If you do not agree with any part of these terms, please refrain from using our website.",
  },
  {
    id: 2,
    heading: "Intellectual Property",
    description:
      "All content on this website, including but not limited to text, graphics, logos, images, product names, trademarks, and digital downloads, is the property of Proforce or its licensors and is protected by applicable copyright and trademark laws. Unauthorized use, reproduction, or distribution of this material is strictly prohibited.",
  },
  {
    id: 3,
    heading: "Product Information and Application",
    description:
      "Proforce specializes in high-performance Paint Protection Films engineered for ultimate defense.",
    bullets: [
      {
        id: 1,
        heading: "Authorized Installation",
        description:
          " To ensure proper performance and maintain warranty eligibility, Proforce products must be installed by an authorized Proforce installer.",
      },
      {
        id: 2,
        heading: "Accuracy of Information",
        description:
          " While we strive to keep all product descriptions, specifications, and features (such as self-healing, hydrophobic properties, and impact resistance) accurate, Proforce does not warrant that website content is completely error-free, complete. Product specifications are subject to change without notice.",
      },
    ],
  },
  {
    id: 4,
    heading: "Warranty Policy",
    description:
      "Proforce stands behind the quality of its products. Products are covered by the warranty period and terms stated on the relevant product pages against cracking, bubbling, delamination, or yellowing under normal use.",
    bullets: [
      {
        id: 1,
        heading: "",
        description:
          "This warranty is only valid if the installation was performed by an authorized Proforce installer.",
      },
      {
        id: 2,
        heading: "",
        description:
          "The warranty does not cover normal wear and tear, rock chips, scratches, environmental fallout, harsh chemicals, improper washing or maintenance, unauthorized alterations, accidents, collisions, or misuse (whether intentional or accidental).",
      },
      {
        id: 3,
        heading: "",
        description:
          "Claims must be submitted with original proof of purchase and installation.",
      },
    ],
    postDesc:
      "To the fullest extent permitted by law, Proforce's sole obligation under this warranty is limited to replacing the defective film material, and excludes removal, re-installation labor, or incidental vehicle costs unless explicitly stated otherwise on the applicable product warranty document. Except as expressly stated on the relevant product pages, Proforce disclaims all implied warranties, including implied warranties of merchantability and fitness for a particular purpose.",
  },
  {
    id: 5,
    heading: "Limitation of Liability",
    description:
      "To the fullest extent permitted by law, Proforce and its parent company, affiliates, directors, officers, and employees shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our website, products, or services. In no event shall Proforce's total aggregate liability for any claim related to a product exceed the original purchase price paid for the product in question.",
  },
  {
    id: 6,
    heading: "Business Partnerships and Distributor Network",
    description:
      "For businesses partnering with Proforce as authorized installers or distributors, separate written B2B agreements and terms will apply. Any general information provided on this website regarding our distributor or installer network is for informational purposes only and does not constitute a binding partnership or distribution agreement until formal contracts are signed by both parties.",
  },
  {
    id: 7,
    heading: "Third-Party Links",
    description:
      "Our website may contain links to third-party websites or services that are not owned or controlled by Proforce. We assume no responsibility for the content, privacy policies, or practices of any third-party websites.",
  },
  {
    id: 8,
    heading: "Changes to These Terms",
    description:
      "Proforce reserves the right to update or modify these Terms and Conditions at any time by posting the revised version on this page with an updated effective date. Continued use of the website after changes are posted constitutes acceptance of the revised terms.",
  },
  {
    id: 9,
    heading: "Governing Law and Severability",
    description:
      "These Terms and Conditions are governed by and construed in accordance with the laws of the State of Indiana, USA, without regard to conflict-of-law principles. If any provision of these terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.",
  },
  {
    id: 10,
    heading: "Contact Us",
    description:
      "If you have any questions regarding these Terms and Conditions, please contact us through the dedicated support or contact form on our website.",
  },
] as const;

import countries from "i18n-iso-countries";
import en from "i18n-iso-countries/langs/en.json";

countries.registerLocale(en);

// export const COUNTRY_OPTIONS = Object.entries(
//   countries.getNames("en", { select: "official" }),
// )
//   .map(([code, name]) => ({
//     label: name,
//     value: code.toLowerCase(),
//   }))
//   .sort((a, b) => a.label.localeCompare(b.label));

export const COUNTRY_OPTIONS = [
  { label: "Pakistan", value: "pk" },
  { label: "USA", value: "us" },
  { label: "UK", value: "gb" },
  { label: "Canada", value: "ca" },
  { label: "UAE", value: "ae" },
  { label: "Saudi Arabia", value: "sa" },
  { label: "Oman", value: "om" },
  { label: "Qatar", value: "qa" },
  { label: "France", value: "fr" },
  { label: "Portugal", value: "pt" },
  { label: "Georgia", value: "ge" },
  { label: "Belarus", value: "by" },
];
// Product dropdown options (keep in sync with pages/products/[slug].astro)
export const PRODUCT_OPTIONS = [
  { label: "Proforce Color PPF", value: "color-ppf" },
  { label: "Proforce Phantom", value: "phantom" },
  { label: "Proforce Phantom+", value: "phantom-plus" },
  { label: "Proforce Apex Flagship", value: "apex-flagship" },
  { label: "Proforce Apex Seven", value: "apex-seven" },
  { label: "Proforce Phantom Five", value: "phantom-five" },
  { label: "Proforce Satin Matte", value: "phantom-satin" },
];
export const ALL_COUNTRIES = {
  af: "afghanistan",
  al: "albania",
  dz: "algeria",
  ad: "andorra",
  ao: "angola",
  ag: "antigua and barbuda",
  ar: "argentina",
  am: "armenia",
  au: "australia",
  at: "austria",
  az: "azerbaijan",
  bs: "bahamas",
  bh: "bahrain",
  bd: "bangladesh",
  bb: "barbados",
  by: "belarus",
  be: "belgium",
  bz: "belize",
  bj: "benin",
  bt: "bhutan",
  bo: "bolivia",
  ba: "bosnia and herzegovina",
  bw: "botswana",
  br: "brazil",
  bn: "brunei",
  bg: "bulgaria",
  bf: "burkina faso",
  bi: "burundi",
  cv: "cabo verde",
  kh: "cambodia",
  cm: "cameroon",
  ca: "canada",
  cf: "central african republic",
  td: "chad",
  cl: "chile",
  cn: "china",
  co: "colombia",
  km: "comoros",
  cg: "congo",
  cr: "costa rica",
  hr: "croatia",
  cu: "cuba",
  cy: "cyprus",
  cz: "czech republic",
  dk: "denmark",
  dj: "djibouti",
  dm: "dominica",
  do: "dominican republic",
  ec: "ecuador",
  eg: "egypt",
  sv: "el salvador",
  gq: "equatorial guinea",
  er: "eritrea",
  ee: "estonia",
  sz: "eswatini",
  et: "ethiopia",
  fj: "fiji",
  fi: "finland",
  fr: "france",
  ga: "gabon",
  gm: "gambia",
  ge: "georgia",
  de: "germany",
  gh: "ghana",
  gr: "greece",
  gd: "grenada",
  gt: "guatemala",
  gn: "guinea",
  gw: "guinea-bissau",
  gy: "guyana",
  ht: "haiti",
  hn: "honduras",
  hu: "hungary",
  is: "iceland",
  in: "india",
  id: "indonesia",
  ir: "iran",
  iq: "iraq",
  ie: "ireland",
  il: "israel",
  it: "italy",
  jm: "jamaica",
  jp: "japan",
  jo: "jordan",
  kz: "kazakhstan",
  ke: "kenya",
  ki: "kiribati",
  kp: "korea (north)",
  kr: "korea (south)",
  kw: "kuwait",
  kg: "kyrgyzstan",
  la: "laos",
  lv: "latvia",
  lb: "lebanon",
  ls: "lesotho",
  lr: "liberia",
  ly: "libya",
  li: "liechtenstein",
  lt: "lithuania",
  lu: "luxembourg",
  mg: "madagascar",
  mw: "malawi",
  my: "malaysia",
  mv: "maldives",
  ml: "mali",
  mt: "malta",
  mh: "marshall islands",
  mr: "mauritania",
  mu: "mauritius",
  mx: "mexico",
  fm: "micronesia",
  md: "moldova",
  mc: "monaco",
  mn: "mongolia",
  me: "montenegro",
  ma: "morocco",
  mz: "mozambique",
  mm: "myanmar",
  na: "namibia",
  nr: "nauru",
  np: "nepal",
  nl: "netherlands",
  nz: "new zealand",
  ni: "nicaragua",
  ne: "niger",
  ng: "nigeria",
  mk: "north macedonia",
  no: "norway",
  om: "oman",
  pk: "pakistan",
  pw: "palau",
  ps: "palestine",
  pa: "panama",
  pg: "papua new guinea",
  py: "paraguay",
  pe: "peru",
  ph: "philippines",
  pl: "poland",
  pt: "portugal",
  qa: "qatar",
  ro: "romania",
  ru: "russia",
  rw: "rwanda",
  kn: "saint kitts and nevis",
  lc: "saint lucia",
  vc: "saint vincent and the grenadines",
  ws: "samoa",
  sm: "san marino",
  st: "sao tome and principe",
  sa: "saudi arabia",
  sn: "senegal",
  rs: "serbia",
  sc: "seychelles",
  sl: "sierra leone",
  sg: "singapore",
  sk: "slovakia",
  si: "slovenia",
  sb: "solomon islands",
  so: "somalia",
  za: "south africa",
  ss: "south sudan",
  es: "spain",
  lk: "sri lanka",
  sd: "sudan",
  sr: "suriname",
  se: "sweden",
  ch: "switzerland",
  sy: "syria",
  tw: "taiwan",
  tj: "tajikistan",
  tz: "tanzania",
  th: "thailand",
  tl: "timor-leste",
  tg: "togo",
  to: "tonga",
  tt: "trinidad and tobago",
  tn: "tunisia",
  tr: "turkey",
  tm: "turkmenistan",
  tv: "tuvalu",
  ug: "uganda",
  ua: "ukraine",
  ae: "united arab emirates",
  gb: "united kingdom",
  us: "united states",
  uy: "uruguay",
  uz: "uzbekistan",
  vu: "vanuatu",
  va: "vatican city",
  ve: "venezuela",
  vn: "vietnam",
  ye: "yemen",
  zm: "zambia",
  zw: "zimbabwe",
};

export const INSTALLERS = {
  pk: {
    islamabad: [
      {
        name: "Finish X",
        contact: "03346337777",
        address:
          "G-12, Service Road, near The Padel District Islamabad, Pakistan",
        instagram:
          "https://www.instagram.com/finishxofficial?igsh=MTVjam45eGUzdGVnYg==",
        google_map: "https://maps.app.goo.gl/fMPQx5w6Akid6rv47?g_st=ic",
        marker: {
          lat: 33.6596,
          lng: 72.9808,
        },
      },
      {
        name: "Cartist Co.",
        contact: "03335375623",
        address: "Cartist co., opposite NUST Gate # 02, H-13 Islamabad",
        instagram:
          "https://www.instagram.com/cartistco.pk?igsh=MWduZWtneThoejRzYw==",
        google_map: "https://maps.app.goo.gl/Zmw8Gx5zijotaGK6A?g_st=ic",
        marker: {
          lat: 33.6491,
          lng: 72.9912,
        },
      },
      {
        name: "Eleven Detailing",
        contact: "03335162466",
        address: "House 436-B, Street 8, G-10/2, Islamabad 44000",
        instagram:
          "https://www.instagram.com/elevendetailingstudio?igsi=YTRrbzhlN29mdTRq",
        google_map: "https://maps.app.goo.gl/K8HxzEYQCbLwirc16?g_st=ic",
        marker: {
          lat: 33.6784,
          lng: 73.0031,
        },
      },
      {
        name: "Car Chemistry",
        contact: "0324 4117527",
        address: "Toyota Sure, Plot 394 Potohar Rd, I-9/3, Islamabad 44000",
        instagram: "https://www.instagram.com/car_chemistry_c2",
        google_map: "https://maps.app.goo.gl/Qy512auCLeLf8zVd9?g_st=ic",
        marker: {
          lat: 33.6702,
          lng: 73.0641,
        },
      },
      {
        name: "Galaxy Car Detailing",
        contact: "0340 5771140",
        address:
          "Rajput Plaza Fazal E Haq Rd, near PIA booking office, Block E, G-6/2 Blue Area, Islamabad 44000",
        instagram: "https://www.instagram.com/galaxycardetailing",
        google_map: "https://maps.app.goo.gl/tZAy72KjpcxHEm9H7?g_st=ic",
        marker: {
          lat: 33.7190658,
          lng: 73.0748458,
        },
      },
      {
        name: "The Studio",
        contact: "0331 7557766",
        address: "8 Hill Rd, F-6/3, Islamabad 44220",
        instagram: "https://www.instagram.com/thestudioisb",
        google_map: "https://maps.app.goo.gl/g9yvV8EeevgnDo9s7",
        marker: {
          lat: 33.7348193,
          lng: 73.07135,
        },
      },
      {
        name: "Finesse Car Care Isb",
        contact: "0306 5885222",
        address: "Opposite NUST Gate # 02, H-13, Islamabad, 55000",
        instagram: "https://www.instagram.com/finesse.carcare.pk",
        google_map: "https://maps.app.goo.gl/5YZeUX49mDh9j7zG9",
        marker: {
          lat: 33.6491,
          lng: 72.9912,
        },
      },
    ],
    lahore: [
      {
        name: "Finesse Car Care",
        contact: "0306 5885222",
        address:
          "Total Petrol Pump, Main Ferozpur Road, next to Hameed Latif Hospital, Abu Bakar Block, Garden Town, Lahore, 54600",
        instagram: "https://www.instagram.com/finesse.carcare.pk",
        google_map: "https://maps.app.goo.gl/pNoMjNXCp8mHvZDH8",
        marker: {
          lat: 31.4997,
          lng: 74.3236,
        },
      },
      {
        name: "Auto Aesthetica",
        contact: "0324 4117527",
        address: "385, Block F1, Johar Town, Lahore, 54770, Pakistan",
        instagram: "https://www.instagram.com/autoaestheticapk",
        google_map: "https://maps.app.goo.gl/7aHzuNxwr2zpq4Wp8?g_st=ipc",
        marker: {
          lat: 31.4721,
          lng: 74.2776,
        },
      },
    ],
    karachi: [
      {
        name: "Pro Tech Detaling",
        contact: "0330 4104107",
        address:
          "Plot No 87-A PECHS Block 2, Mahmood Gaznavi Road Off Khalid Bin Waleed Road Karachi, Pakistan",
        instagram: "https://www.instagram.com/protechdetailing.pk",
        google_map: "https://maps.app.goo.gl/39jk3Ypq7dMVtmq49?g_st=ic",
        marker: {
          lat: 24.8711,
          lng: 67.0624,
        },
      },
    ],
    rawalpindi: [
      {
        name: "Car Art",
        contact: "0332 5121952",
        address:
          "Commercial Plot # B, Main Airport Road, St 9, Faisal Colony, Rawalpindi 00444",
        instagram: "https://www.instagram.com/carartpakistan",
        google_map: "https://maps.app.goo.gl/TRnWZXGvW62qhR8G8",
        marker: {
          lat: 33.6025491,
          lng: 73.1228961,
        },
      },
      {
        name: "Detail Dungeon",
        contact: "0326 0167777",
        address:
          "Al-Samad Tower, GT Road, adjacent Elysium Marquee, Model Town Humak, Islamabad",
        instagram: "https://www.instagram.com/detaildungeon",
        google_map: "https://maps.app.goo.gl/u5P7cjQwqDqzq3Wt9",
        marker: {
          lat: 33.5369648,
          lng: 73.1256279,
        },
      },
      {
        name: "Reload Auto",
        contact: "0308 5559999",
        address:
          "Alfalah Plaza, Kiyani House Street, Opp DHA 2 Gate 2, GT Road, Islamabad 00666",
        instagram: "https://www.instagram.com/reloadautocaree",
        google_map: "https://maps.app.goo.gl/sYMfV5LaVvwJCJRS9",
        marker: {
          lat: 33.5237103,
          lng: 73.1418174,
        },
      },
    ],
    bahawalpur: [
      {
        name: "Reshine Car Studio",
        contact: "0300 4801333",
        address:
          "Lower Ground Floor, Gourmet Bakers, Gulberg Road, Model Town, Bahawalpur, 63100",
        instagram: "https://www.instagram.com/reshinecarstudio",
        google_map: "https://maps.app.goo.gl/mSUXw9kteRpmjpZ57",
        marker: {
          lat: 29.4004814,
          lng: 71.6546185,
        },
      },
    ],
    "wah cantt": [
      {
        name: "Wash X",
        contact: "0313 5051818",
        address:
          "Main Boulevard, Block B, New City Phase 2, Wah Cantt, Pakistan",
        instagram: "https://www.instagram.com/washxwahcantt1",
        google_map: "https://maps.app.goo.gl/A6iPFPZ6moYfezYJA?g_st=ic",
        marker: {
          lat: 33.7846,
          lng: 72.7314,
        },
      },
    ],
    jhelum: [
      {
        name: "Auto Correct",
        contact: "0321 3070100",
        address: "GT road, Kala Gujran, Jhelum. 49600",
        instagram: "https://www.instagram.com/autocorrectpk",
        google_map: "https://maps.app.goo.gl/29xcfdq23WRebMFz8?g_st=ic",
        marker: {
          lat: 32.9338,
          lng: 73.7431,
        },
      },
    ],
  },
  ge: {
    tbilisi: [
      {
        name: "Geowrap Tbilisi",
        contact: "+995593103113",
        address: "9 Farsadani St, Tbilisi 0131, Georgia",
        instagram: "https://www.instagram.com/geowrap",
        google_map: "https://maps.app.goo.gl/tWRwhmH149whrQqj9?g_st=ic",
        marker: {
          lat: 41.784637,
          lng: 44.7649602,
        },
      },
    ],
  },
  by: {
    minsk: [
      {
        name: "Mihedov Wrap",
        contact: "+375293852167",
        address: "220073, Republic of Belarus, Minsk, Olshevskogo St. 23-35",
        instagram: "https://www.instagram.com/mihedov_wrap",
        marker: {
          lat: 53.9006011,
          lng: 27.558972,
        },
        google_maps: "https://maps.app.goo.gl/PPqBNFgLuxJHZtS7A",
      },
    ],
  },
};

export const MAPS_API_KEY = "AIzaSyAGp6xHO7mzYFUki6OoNqgBCyM7tIJhLOI";

// ---------------------------------------------------------------------------
// Installer dropdown options (flattened from INSTALLERS: country -> city -> list)
// ---------------------------------------------------------------------------
const slugify = (str: string) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const INSTALLER_OPTIONS = Object.entries(INSTALLERS).flatMap(
  ([countryCode, cities]) =>
    Object.entries(cities as Record<string, { name: string }[]>).flatMap(
      ([cityKey, installers]) =>
        installers.map((installer) => ({
          label: installer.name,
          value: `${countryCode}-${cityKey}-${slugify(installer.name)}`,
          country: countryCode,
          city: cityKey,
        })),
    ),
);

/**
 * Installer options narrowed to the selected country / city.
 * A filter is only applied when it matches a key in INSTALLERS,
 * otherwise the full list is returned.
 */
export function getInstallerOptions(country?: string, city?: string) {
  const countryKey = country ? String(country).toLowerCase() : "";
  const cityKey = city ? String(city).toLowerCase() : "";

  let options = INSTALLER_OPTIONS;
  if (countryKey && options.some((o) => o.country === countryKey)) {
    options = options.filter((o) => o.country === countryKey);
    if (cityKey && options.some((o) => o.city === cityKey)) {
      options = options.filter((o) => o.city === cityKey);
    }
  }
  return options.map(({ label, value }) => ({ label, value }));
}

// ---------------------------------------------------------------------------
// Full product catalog (copied from pages/products/[slug].astro)
// ---------------------------------------------------------------------------
export const PRODUCTS = [
  // Color PPF
  {
    id: 7,
    background: ColorPPFBg,
    colors: {
      rectClass: "opacity-90",
      warrantyBg: "bg-pf-black",
      textHeadingMain: "text-[#7C2E4D]",
      textWarranty: "text-[#AE3D66]/10",
      textWarrantyStroke:
        "[-webkit-text-stroke:1px_#AE3D66] md:[-webkit-text-stroke:2px_#AE3D66]",
      textHeadingStroke: "[-webkit-text-stroke:1px_#AE3D66]",
      stroke: "#060A14",
      fill: "#AE3D66",
      textHeading: "text-[#AE3D66]",
    },
    descriptionTitle: "Color That Protects",
    video: "/vids/phantom.mp4",
    title: "Proforce Color PPF",
    slug: "color-ppf",
    seo: {
      metaTitle: "Proforce Color PPF | 7.5-Mil ART TECHNOLOGY™ Colored Film",
      metaDescription:
        "Change your car's color with real 7.5-mil rock-chip armor. Proforce Color PPF features ART TECHNOLOGY™ stretch-free alignment, deep gloss, and self-healing.",
      h1: "Proforce Color PPF — 7.5-Mil Colored Paint Protection Film",
      imgAlt:
        "Proforce Color PPF PFC7-60-50 7.5-mil ART Technology colored paint protection film",
    },
    thickness: "7.5 mil",
    warranty: "5 years",
    technology: {
      heading: "ART TECHNOLOGY™",
      description:
        "Our Advanced Repositioning Technology ensures stretch-free alignment, and the polymer-infused film delivers a paint-like finish and road protection.",
    },
    image: "/images/products/product-color-ppf.webp",
    sku: "PFC7-60-50",
    description:
      "Change your car's color without giving up protection. Proforce Color PPF pairs rich, paint-like color with a 7.5-mil shield that defends against rock chips and heals light scratches, something standard vinyl can't do.",
    features: [
      {
        id: 1,
        title: "Rock Armor",
        description:
          "Durable 7.5-mil film delivers bold color with real stone-chip defense.",
        icon: IconResistance,
      },
      {
        id: 2,
        title: "Rich Color",
        description:
          "Deep, paint-like color with a smooth, high-gloss shine vinyl can't match.",
        icon: IconProtection,
      },
      {
        id: 3,
        title: "Color Change",
        description:
          "Hydrophobic, UV-resistant topcoat repels dirt and keeps color vibrant.",
        icon: IconHydrophobic,
      },
      {
        id: 4,
        title: "Swirl Eraser",
        description:
          "Self-healing finish erases light swirls with heat for a flawless look.",
        icon: IconHealing,
      },
    ],
  },
  // Phantom
  {
    id: 1,
    background: PhantomBg,
    colors: {
      rectClass: "opacity-70",
      warrantyBg: "bg-pf-navy-dark",
      textHeadingMain: "text-[#4D5A71]",
      textWarranty: "text-white/5",
      textWarrantyStroke:
        "[-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]",
      textHeadingStroke: "[-webkit-text-stroke:1px_#4D5A71]",
      stroke: "#21314D",
      fill: "#FDD637",
      textHeading: "text-pf-navy-dark",
    },
    descriptionTitle: "Premium Everyday Protection",
    video: "/vids/phantom.mp4",
    title: "Proforce Phantom",
    slug: "phantom",
    seo: {
      metaTitle: "Proforce Phantom PPF | 7.5-Mil High-Gloss Daily Protection",
      metaDescription:
        "Premium 7.5-mil invisible paint protection film for daily drivers. Proforce Phantom stops rock chips, bug splatter, and UV damage with high-gloss clarity.",
      h1: "Proforce Phantom — 7.5-Mil High-Gloss Paint Protection Film",
      imgAlt:
        "Proforce Phantom PFP7-60-50 7.5-mil invisible high-gloss paint protection film",
    },
    thickness: "7.5 mil",
    warranty: "6 years",
    technology: {
      heading: "HIGH-GLOSS FINISH",
      description:
        "A crystal-clear topcoat enhances your paint's original look with brilliant shine, hydrophobic defense and everyday protection.",
    },
    image: "/images/products/product-phantom.webp",
    sku: "PFP7-60-50",
    description:
      "Premium protection for the everyday driver. A 7.5-mil invisible shield defends against daily rock chips, bug splatter and sun damage while keeping your original paint bright and glossy.",
    features: [
      {
        id: 1,
        title: "Daily Armor",
        description:
          "Invisible 7.5-mil shield guards paint from stone chips and bug splatter.",
        icon: IconResistance,
      },
      {
        id: 2,
        title: "Sun Barrier",
        description:
          "UV-blocking film keeps paint vibrant and the film crystal clear.",
        icon: IconProtection,
      },
      {
        id: 3,
        title: "Easy Clean",
        description:
          "Water-repelling surface keeps dirt and mud from sticking for faster washes.",
        icon: IconHydrophobic,
      },
      {
        id: 4,
        title: "Heat Healing",
        description:
          "Warm sun fades light swirl marks and scuffs, keeping paint fresh.",
        icon: IconHealing,
      },
    ],
  },
  // Phantom+
  {
    id: 2,
    background: PhantomPlusBg,
    colors: {
      warrantyBg: "bg-pf-navy-dark",
      rectClass: "opacity-70",
      textHeadingMain: "text-[#4D5A71]",
      textWarranty: "text-white/5",
      textWarrantyStroke:
        "[-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]",
      textHeadingStroke: "[-webkit-text-stroke:1px_#4D5A71]",
      stroke: "#21314D",
      fill: "#FDD637",
      textHeading: "text-pf-navy-dark",
    },
    descriptionTitle: "Pro-Grade Protection",
    video: "/vids/phantom-plus.mp4",
    title: "Proforce Phantom+",
    slug: "phantom-plus",
    seo: {
      metaTitle: "Proforce Phantom+ PPF | Pro-Grade 8.5-Mil Self-Healing Film",
      metaDescription:
        "Pro-grade 8.5-mil highway armor. Proforce Phantom+ delivers active self-healing polymers, anti-yellowing UV guard, and hydrophobic water beading.",
      h1: "Proforce Phantom+ — Pro-Grade 8.5-Mil Active Self-Healing PPF",
      imgAlt:
        "Proforce Phantom+ PFP8-60-50 8.5-mil active self-healing highway paint protection film",
    },
    thickness: "8.5 mil",
    warranty: "6 years",
    technology: {
      heading: "ACTIVE SELF-HEALING",
      description:
        "Advanced elastomeric polymers in an 8.5-mil shield actively heal surface scratches and swirl marks with natural heat exposure.",
    },
    image: "/images/products/product-phantom-plus.webp",
    sku: "PFP8-60-50",
    description:
      "Pro-grade protection for drivers on rough roads every day. A tough 8.5-mil shield with active self-healing defends against stone chips and highway wear, staying virtually invisible year-round.",
    features: [
      {
        id: 1,
        title: "Highway Armor",
        description:
          "Upgraded 8.5-mil film cushions your paint against rock chips at highway speed.",
        icon: IconResistance,
      },
      {
        id: 3,
        title: "UV Guard",
        description:
          "Anti-yellowing formula blocks UV rays to prevent fading and hazing.",
        icon: IconProtection,
      },
      {
        id: 2,
        title: "Water Beading",
        description:
          "Hydrophobic topcoat sends rain and road spray rolling off your paint.",
        icon: IconHydrophobic,
      },
      {
        id: 4,
        title: "Self Healing",
        description:
          "Advanced polymers erase everyday wash marks with sun or warm water.",
        icon: IconHealing,
      },
    ],
  },
  // Apex Flagship
  {
    id: 3,
    background: ApexFlagshipBg,
    colors: {
      rectClass: "opacity-90",
      warrantyBg: "bg-pf-black",
      textHeadingMain: "text-[#51535A]",
      textWarranty: "text-white/10",
      textWarrantyStroke:
        "[-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]",
      textHeadingStroke: "[-webkit-text-stroke:1px_#51535A]",
      stroke: "#FFFFFF",
      fill: "#060A14",
      textHeading: "text-pf-navy-dark",
    },
    descriptionTitle: "The Ultimate Protection",
    video: "/vids/apex.mp4",
    title: "Proforce Apex Flagship",
    slug: "apex-flagship",
    seo: {
      metaTitle: "Proforce Apex Flagship PPF | 8.5-Mil EVOCOAT™ Protection",
      metaDescription:
        "The ultimate 8.5-mil paint protection film. Proforce Apex Flagship features EVOCOAT TECHNOLOGY™ nano-ceramic gloss, color cap sheet weeding, and self-healing.",
      h1: "Proforce Apex Flagship — 8.5-Mil EVOCOAT™ Paint Protection Film",
      imgAlt:
        "Proforce Apex Flagship PFA-60-50 8.5-mil EVOCOAT nano-ceramic paint protection film",
    },
    thickness: "8.5 mil",
    warranty: "10 years",
    technology: {
      heading: "EVOCOAT TECHNOLOGY™",
      description:
        "Our proprietary nano-ceramic topcoat intensifies gloss to a mirror-like finish, repels water and stains, and shields paint from UV damage.",
    },
    image: "/images/products/product-apex-flagship.webp",
    sku: "PFA-60-50",
    description:
      "The apex of paint protection, built for owners who accept nothing less. An ultra-tough 8.5-mil shield defends against rock chips and road hazards, while mirror-deep EVOCOAT TECHNOLOGY™ keeps your car flawless for years.",
    features: [
      {
        id: 1,
        title: "Ultimate Armor",
        description:
          "Top-tier 8.5-mil shield absorbs rock chips, road debris and bug acids.",
        icon: IconResistance,
      },
      {
        id: 3,
        title: "Color Cap sheet",
        description:
          "Evocoat topcoat adds wet shine, blocks UV and offers fast, easy pre-cut weeding.",
        icon: IconProtection,
      },
      {
        id: 2,
        title: "Ultra Clarity",
        description:
          "Hydrophobic surface enhances color with metallic pop and repels water & dirt.",
        icon: IconHydrophobic,
      },
      {
        id: 4,
        title: "Self Healing",
        description:
          "Heat-activated top layer erases fine scratches and swirl marks in the sun.",
        icon: IconHealing,
      },
    ],
  },
  // Apex Seven
  {
    id: 4,
    background: ApexSevenBg,
    colors: {
      rectClass: "opacity-90",
      warrantyBg: "bg-pf-black",
      textHeadingMain: "text-[#51535A]",
      textWarranty: "text-white/10",
      textWarrantyStroke:
        "[-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]",
      textHeadingStroke: "[-webkit-text-stroke:1px_#51535A]",
      stroke: "#FFFFFF",
      fill: "#060A14",
      textHeading: "text-pf-navy-dark",
    },
    descriptionTitle: "Heavy-Duty Armor",
    video: "/vids/apex.mp4",
    title: "Proforce Apex Seven",
    slug: "apex-seven",
    seo: {
      metaTitle: "Proforce Apex Seven PPF | Heavy-Duty 8.5-Mil EVOCOAT™ Film",
      metaDescription:
        "Heavy-duty 8.5-mil paint protection for tough roads. Proforce Apex Seven pairs EVOCOAT TECHNOLOGY™ stain defense with glass clarity and swirl healing.",
      h1: "Proforce Apex Seven — Heavy-Duty 8.5-Mil EVOCOAT™ PPF",
      imgAlt:
        "Proforce Apex Seven PFA7-60-50 heavy-duty 8.5-mil EVOCOAT paint protection film",
    },
    thickness: "8.5 mil",
    warranty: "7 years",
    technology: {
      heading: "EVOCOAT TECHNOLOGY™",
      description:
        "Heavy-duty 8.5-mil film paired with Evocoat nano-ceramic technology for maximum impact defense and a rich, stain-resistant gloss.",
    },
    image: "/images/products/product-apex-seven.webp",
    sku: "PFA7-60-50",
    description:
      "Heavy-duty protection for tough roads and harsh weather. Extra-thick 8.5-mil armor and EVOCOAT TECHNOLOGY™ defend your paint from gravel, salt and grime preserving showroom-new look for years.",
    features: [
      {
        id: 1,
        title: "Heavy Armor",
        description:
          "Extra-thick 8.5-mil film shrugs off gravel, stone chips and road salt.",
        icon: IconResistance,
      },
      {
        id: 3,
        title: "Glass Clarity",
        description:
          "Distortion-free clarity enriches factory color with deep, high-gloss shine.",
        icon: IconProtection,
      },
      {
        id: 2,
        title: "Stain Defense",
        description:
          "Ceramic-infused coat repels water spots, bird droppings and road grime.",
        icon: IconHydrophobic,
      },

      {
        id: 4,
        title: "Swirl Healing",
        description:
          "Warm sun smooths light scuffs and wash swirls automatically.",
        icon: IconHealing,
      },
    ],
  },
  // Phantom Five
  {
    id: 5,
    background: PhantomFiveBg,
    colors: {
      rectClass: "opacity-70",
      warrantyBg: "bg-pf-navy-dark",
      textHeadingMain: "text-[#4D5A71]",
      textWarranty: "text-white/5",
      textWarrantyStroke:
        "[-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]",
      textHeadingStroke: "[-webkit-text-stroke:1px_#4D5A71]",
      stroke: "#21314D",
      fill: "#FDD637",
      textHeading: "text-pf-navy-dark",
    },
    descriptionTitle: "Smart Daily Defense",
    video: "/vids/phantom.mp4",
    title: "Proforce Phantom Five",
    slug: "phantom-five",
    seo: {
      metaTitle: "Proforce Phantom Five PPF | Smart 7.5-Mil Daily Defense Film",
      metaDescription:
        "Smart, dependable 7.5-mil protection for daily commutes. Proforce Phantom Five guards against road chips, UV fading, and grime with sun-activated healing.",
      h1: "Proforce Phantom Five — 7.5-Mil Smart Daily Defense PPF",
      imgAlt:
        "Proforce Phantom Five PFF7-60-50 7.5-mil everyday commuter paint protection film",
    },
    thickness: "7.5 mil",
    warranty: "5 years",
    technology: {
      heading: "EVERYDAY DEFENSE",
      description:
        "A glossy, crystal-clear topcoat with built-in hydrophobic protection repels water, dirt and road grime, so your vehicle looks newer, longer.",
    },
    image: "/images/products/product-phantom-five.webp",
    sku: "PFF7-60-50",
    description:
      "Smart, dependable protection for your daily commute. A 7.5-mil barrier guards your car against road chips, sun damage and dirt, giving you peace of mind at outstanding value.",
    features: [
      {
        id: 1,
        title: "Commuter Armor",
        description:
          "Dependable 7.5-mil barrier absorbs highway pebbles and parking-lot scuffs.",
        icon: IconResistance,
      },
      {
        id: 3,
        title: "Fade Guard",
        description:
          "Filters harsh sunlight to protect paint from early fading.",
        icon: IconProtection,
      },
      {
        id: 2,
        title: "Slick Surface",
        description:
          "Smooth, glossy topcoat sheds rain and road dust for quicker washes.",
        icon: IconHydrophobic,
      },
      {
        id: 4,
        title: "Sun Healing",
        description:
          "Light wash marks gradually fade when parked in warm sunlight.",
        icon: IconHealing,
      },
    ],
  },
  // Satin Matte
  {
    id: 6,
    background: PhantomSatinBg,
    colors: {
      rectClass: "opacity-70",
      warrantyBg: "bg-pf-navy-dark",
      textHeadingMain: "text-[#4D5A71]",
      textWarranty: "text-white/5",
      textWarrantyStroke:
        "[-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]",
      textHeadingStroke: "[-webkit-text-stroke:1px_#4D5A71]",
      stroke: "#21314D",
      fill: "#FDD637",
      textHeading: "text-pf-navy-dark",
    },
    descriptionTitle: "Matte Finish with Protection",
    video: "/vids/phantom.mp4",
    title: "Proforce Satin Matte",
    slug: "phantom-satin",
    seo: {
      metaTitle: "Proforce Satin Matte PPF | 7.5-Mil Matte, 5-Yr Warranty",
      metaDescription:
        "Transform gloss paint into a smooth satin finish. Proforce Satin Matte 7.5-mil PPF blocks rock chips and UV fading, heals swirls, with a 5-year warranty.",
      h1: "Proforce Satin Matte — 7.5-Mil Stealth Matte Paint Protection Film",
      imgAlt:
        "Proforce Satin Matte PFS7-60-50 7.5-mil stealth satin matte paint protection film",
    },
    thickness: "7.5 mil",
    warranty: "5 years",
    technology: {
      heading: "SATIN MATTE FINISH",
      description:
        "A refined satin topcoat creates a smooth, low-sheen matte look while adding hydrophobic defense and UV protection against everyday road hazards.",
    },
    image: "/images/products/product-phantom-satin.webp",
    sku: "PFS7-60-50",
    description:
      "Premium protection with a bold, modern satin finish. A 7.5-mil clear shield guards your paint from rock chips, road debris and UV fading while giving your car a smooth, understated matte look.",
    features: [
      {
        id: 1,
        title: "Satin Armor",
        description:
          "Durable 7.5-mil film absorbs rock chips, road debris and daily scuffs.",
        icon: IconResistance,
      },
      {
        id: 3,
        title: "Satin Matte Finish",
        description:
          "Transforms gloss paint into a smooth, rich satin look without repainting.",
        icon: IconProtection,
      },
      {
        id: 2,
        title: "Stealth Look",
        description:
          "Hydrophobic topcoat repels water, dirt and mud for quick, easy washes.",
        icon: IconHydrophobic,
      },

      {
        id: 4,
        title: "Self Healing",
        description:
          "Warm sun fades light swirls and scuffs, keeping the satin finish fresh.",
        icon: IconHealing,
      },
    ],
  },
];

export type Product = (typeof PRODUCTS)[number];
