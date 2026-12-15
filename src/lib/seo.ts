import type { Metadata } from "next";
import { media, serviceAreaPhrase, site } from "@/lib/site";

export const defaultTitle = {
  default: `${site.shortName} | Concrete Scanning & GPR in Winnipeg`,
  template: `%s | ${site.shortName}`,
};

export const defaultOgImage = {
  url: media.winnipeg,
  width: 1200,
  height: 698,
  alt: "Structure Scan technician using a ground penetrating radar cart on the Manitoba Legislative Building grounds in Winnipeg",
};

export type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  index?: boolean;
  /** Use `title` as the full document title, without appending " | Structure Scan". */
  absoluteTitle?: boolean;
};

export function canonicalUrl(path: string) {
  if (path === "/") return site.url;
  return new URL(path, site.url).toString();
}

export function pageMeta({
  title,
  description,
  path,
  image,
  index = true,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const url = canonicalUrl(path);
  const ogImage = image
    ? [
        {
          url: image.url,
          alt: image.alt,
          width: image.width ?? 1200,
          height: image.height ?? 630,
        },
      ]
    : [defaultOgImage];
  const brandedTitle = absoluteTitle ? title : `${title} | ${site.shortName}`;

  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title: brandedTitle,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_CA",
      images: ogImage,
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [
        {
          url: ogImage[0].url,
          alt: ogImage[0].alt,
          width: ogImage[0].width,
          height: ogImage[0].height,
        },
      ],
    },
  };
}

export const pageSeo = {
  home: {
    title: "Structure Scan | Concrete Scanning & GPR in Winnipeg",
    description:
      `Family-owned damage prevention in Winnipeg: concrete scanning (GPR), void detection, utility locating, locate management, thermography, and sewer camera inspections across ${serviceAreaPhrase}.`,
    path: "/",
    image: defaultOgImage,
    absoluteTitle: true,
  },
  services: {
    title: "Damage prevention services in Manitoba",
    description:
      "Advanced GPR, void detection, concrete scanning, utility locating, locate management, thermography, and sewer camera inspections from Structure Scan Inc. in Winnipeg.",
    path: "/services",
    image: {
      url: media.warehouseGrid,
      alt: "Warehouse concrete floor marked with a white scan grid before ground penetrating radar work",
    },
  },
  voidDetection: {
    title: "GPR Void Detection Under Concrete Slabs | Structure Scan",
    description:
      "GPR scans that locate voids under concrete slabs, marked in paint or AR the same day, plus a written report. Watermain leaks, settling, slab lifting.",
    path: "/services/void-detection",
    absoluteTitle: true,
    image: {
      url: media.voidOutline,
      alt: "Void outline painted in pink on a concrete floor after a GPR scan, with VOID written inside the outline",
      width: 1200,
      height: 810,
    },
  },
  advancedGpr: {
    title: "Bridge Deck and Roadway GPR Assessments | Structure Scan",
    description:
      "GPR bridge deck and road assessments with cover maps, deterioration maps and a written report your engineer can use. Parkades and large slabs too.",
    path: "/services/advanced-gpr",
    absoluteTitle: true,
    image: {
      url: media.advancedGprDeck,
      alt: "Augmented-reality overlay of GPR scan data on an asphalt-surfaced bridge deck, with coloured reflection bands across the lanes",
      width: 522,
      height: 394,
    },
  },
  concreteScanning: {
    title: "Concrete scanning & GPR in Winnipeg",
    description:
      "Non-destructive ground penetrating radar to locate rebar, post-tension cables, conduits, voids, and slab thickness before you cut or core. Based in Winnipeg.",
    path: "/services/concrete-scanning",
    image: {
      url: media.rebarGrid,
      alt: "Rebar grid marked on a concrete slab beside a tablet showing a GPR radargram",
    },
  },
  concreteScanningCost: {
    title: "Concrete Scanning Cost in Winnipeg | GPR FAQ",
    description:
      "What affects concrete scanning cost in Winnipeg, GPR vs X-ray, how deep GPR scans, and same-day results. Call Structure Scan: 1-204-777-6590.",
    path: "/services/concrete-scanning/cost",
    image: {
      url: media.rebarGrid,
      alt: "Rebar grid marked on a concrete slab beside a tablet showing a GPR radargram",
    },
  },
  utilityLocating: {
    title: "Utility Locates in Winnipeg | Private Utility Locating",
    description:
      "Private utility locates in Winnipeg, marked on site and GPS-mapped (GNSS, submeter) so crews know where water, gas, electric, sewer, and telecom lines run.",
    path: "/services/utility-locating",
    image: {
      url: media.map1,
      alt: "Colour-coded utility paths mapped over a commercial parking lot in Manitoba",
    },
  },
  locateManagement: {
    title: "Locate management (LMS) in Winnipeg",
    description:
      "Click Before You Dig MB tickets, public locates, private sweeps, and GPS-mapped deliverables coordinated by Structure Scan’s locate management service.",
    path: "/services/locate-management",
    image: {
      url: media.warehouseTechs,
      alt: "Two technicians reviewing scan data on a tablet on a marked warehouse slab",
    },
  },
  thermography: {
    title: "Thermography for in-floor heating",
    description:
      "Locate in-floor and radiant heating lines in concrete without cutting or drilling. Thermographic imaging from Structure Scan Inc. in Winnipeg.",
    path: "/services/thermography",
    image: {
      url: media.thermo1,
      alt: "In-floor heating loops marked in red around vehicle lifts on a shop floor",
    },
  },
  sewerCamera: {
    title:
      "Sewer Camera & Weeping Tile Inspection in Winnipeg | Structure Scan",
    description:
      "Sewer camera and weeping tile inspections in Winnipeg. Find roots, cracks and blockages, with location and depth. Call 204-777-6590 for an estimate.",
    path: "/services/sewer-camera",
    absoluteTitle: true,
    image: {
      url: media.sewerSee,
      alt: "Sewer camera views showing pipe interiors, debris, and standing water",
      width: 800,
      height: 480,
    },
  },
  utilityCodesColours: {
    title: "Utility Locate Color Codes in Canada | Structure Scan",
    description:
      "Red is electric, yellow gas, orange communications, blue water, green sewer, purple reclaimed water, pink survey, white the planned dig. Chart and FAQ.",
    path: "/utility-codes-colours",
    absoluteTitle: true,
    image: {
      url: media.paintedLocates,
      alt: "Colour-coded utility locate paint marks on a concrete pad in Winnipeg",
      width: 1548,
      height: 1558,
    },
  },
  about: {
    title: "Family-owned damage prevention since 1999",
    description:
      `Founded in Winnipeg in 1999 by Tony Brunette. Family-owned GPR and utility locating across ${serviceAreaPhrase}.`,
    path: "/about",
    image: defaultOgImage,
  },
  team: {
    title: "Owners and technicians in Winnipeg",
    description:
      "Meet Structure Scan’s Winnipeg team: Michael Brunette (CFO), Allan Gunter (CEO), Janine Gunter (COO), founder Tony Brunette, and lead technicians.",
    path: "/about/team",
    image: {
      url: media.warehouseTechs,
      alt: "Structure Scan technicians reviewing scan data on a warehouse slab",
    },
  },
  contact: {
    title: "Call or request a quote in Winnipeg",
    description: `Call ${site.phoneDisplay}, email ${site.email}, or request a quote. Structure Scan Inc., 7 Valde Avenue, Winnipeg, MB R2C 2K8.`,
    path: "/contact",
    image: {
      url: media.brighter,
      alt: "Structure Scan technician scanning with GPR on the Manitoba Legislative Building grounds",
    },
  },
  privacy: {
    title: "Privacy policy",
    description: `How ${site.name} collects and uses personal information through this website, in line with Canadian privacy law.`,
    path: "/privacy",
    image: {
      url: media.logoOval,
      alt: `${site.name} logo`,
    },
  },
} as const satisfies Record<string, PageMetaInput>;
