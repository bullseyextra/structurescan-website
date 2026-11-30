import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { VoidDetectionJsonLd, type FaqItem } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageHero";
import { ButtonLink } from "@/components/ButtonLink";
import { Container, Heading, Prose, Section } from "@/components/LayoutBits";
import { pageMeta, pageSeo } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta(pageSeo.voidDetection);

const linkClass =
  "font-semibold text-brand underline decoration-brand/40 underline-offset-2 hover:text-brand-dark";

const lightLinkClass =
  "font-semibold text-white underline decoration-white/50 underline-offset-2";

const phoneLabel = site.phoneDisplay;

const faqs: readonly FaqItem[] = [
  {
    question: "Can GPR find voids under a concrete slab?",
    answer:
      "Usually, yes. Air- or water-filled gaps under a slab give strong reflections that show up as bright areas on the plan-view map, and we outline them on the floor or in AR.",
  },
  {
    question: "Can GPR tell how deep a void is?",
    answer:
      "No. GPR shows where a void is and how far it spreads, not how deep the gap goes. For that we arrange small cores at the flagged spots and inspect them with a camera.",
  },
  {
    question: "Can a scan miss a void?",
    answer:
      "It can. Very thin gaps, wet clay, dense reinforcing mesh and obstructions all affect detection, so we note conditions in the report and recommend confirmation before repairs.",
  },
  {
    question: "Will you paint marks on my floor?",
    answer:
      "Only if you want them. Void outlines are usually pink or white paint, or we can skip marks and show the results as an AR visualization.",
  },
  {
    question: "How soon do I get results?",
    answer:
      "Marks or AR on the day, plus a same-day jobsheet. The written report typically follows within 7 working days, with rush reports on request.",
  },
  {
    question: "Should I scan before slab jacking or foam injection?",
    answer:
      "Yes. A scan shows where the void is and where the rebar, post-tension cables and conduits are, so injection ports can be placed safely.",
  },
  {
    question: "What causes voids under slabs in Winnipeg?",
    answer:
      "Most often water: watermain breaks, plumbing or sewer leaks and poor drainage wash soil away. Poorly compacted fill and clay that swells and shrinks also play a part.",
  },
  {
    question: "Can you find the leak that caused the void?",
    answer:
      "Often. We can run our sewer camera through cleanouts in the same visit and mark breaks or blockages on the slab above.",
  },
  {
    question: "Do you scan sidewalks, driveways and parking lots?",
    answer:
      "Yes. Outdoors we can also position the data with GNSS and supply CAD or KMZ files.",
  },
  {
    question: "Can you scan right up to the walls?",
    answer:
      "Closer than a cart can. The GS9000 covers the open floor, and the handheld GP8100 scans along walls and in tight spaces.",
  },
  {
    question: "How much does a void scan cost?",
    answer:
      "Every void survey is estimated case by case, based on area, access and what you need delivered. There's no minimum area.",
  },
];

const triggers = [
  "After a watermain break, or a plumbing or sewer leak under the slab",
  "When a floor has settled, cracked, rocks underfoot or sounds hollow",
  "Before slab jacking, lifting or foam injection",
  "Before you buy or lease a building",
  "When sidewalks, driveways or parking lots are sinking or holes are opening up",
  "After flooding or a washout",
] as const;

const steps = [
  {
    title: "Scope and estimate.",
    body: "Tell us the area, the access, whether you want paint marks or an AR visualization, whether you need a written report, and any extras such as a sewer camera inspection or core-hole inspection.",
  },
  {
    title: "Area scans.",
    body: "We scan the open floor in grids with the GS9000 cart. Along walls, in small rooms and around columns and fixtures, we use the handheld GP8100.",
  },
  {
    title: "On-site review.",
    body: "We review live plan-view maps (time slices) and AR overlays on site, so you can see the results before we leave.",
  },
  {
    title: "Marking.",
    body: "Void outlines go on the slab in pink or white paint. If you'd rather keep the floor clean, for example a finished or customer-facing floor, we leave no marks and show the results as an AR visualization. You choose when the job is scoped.",
  },
  {
    title: "Same-day jobsheet.",
    body: "Every job gets a jobsheet the same day, with a Green/Yellow/Red data quality rating that tells you how confident the technician is in the data.",
  },
  {
    title: "Written report.",
    body: "Written reports are typically delivered within 7 working days (about a week) of the scan. Need it sooner? Ask for a rush report when you book.",
  },
] as const;

const deliverables = [
  {
    title: "On site:",
    body: "void outlines in paint, or an AR visualization if you chose no marks. We point out the problem areas to your team before we leave.",
  },
  {
    title: "Same day:",
    body: "the jobsheet with the data quality rating.",
  },
  {
    title: "Outdoor scans only:",
    body: "GNSS-referenced CAD or KMZ files. Positioning by satellite works outdoors, so this applies to sidewalks, driveways and parking lots, not indoor floors.",
  },
] as const;

const reportItems = [
  "A summary of findings",
  "Scope and method",
  "Site conditions that affected the data",
  "Plan-view amplitude maps with grid-by-grid notes",
  "A table of each void-like area with its priority for confirmation",
  "Photos of the marked areas and AR captures",
  "Limitations",
  "Recommendations, for example where to core first",
] as const;

const limits = [
  {
    lead: "It shows footprint, not depth.",
    rest: " GPR detects the presence and footprint of voids and void-like anomalies, but not their depth. FHWA notes that void thickness is hard to estimate because the bottom of a void tends not to show in the data.",
  },
  {
    lead: "It flags anomalies, not certainties.",
    rest: " Air- or water-filled gaps give strong reflections. Water-filled gaps, saturated or washed-out soil, utility trenches and metal can look similar, so we interpret the data with the site context, not colour alone.",
  },
  {
    lead: "Several factors affect detection.",
    rest: " Moisture, clay subgrade, dense reinforcing mesh, very thin gaps and surface obstructions can all reduce what GPR can see. Moisture can make a void stand out or hide it.",
  },
  {
    lead: "Walls are harder to reach.",
    rest: " The cart can't scan right up to a wall. The handheld GP8100 gets closer.",
  },
  {
    lead: "Confirm before repair.",
    rest: " Core-hole camera inspection at the flagged spots confirms what the scan suggests.",
  },
] as const;

const equipment = [
  {
    name: "Proceq GS9000 with GX1 array",
    where:
      "Open floors, aisles and parking lots: whole-area grid scans, live time slices and AR overlays",
    specs: "500 to 3000 MHz stepped frequency; 50 channels; 0.85 m scan width",
  },
  {
    name: "Proceq GP8100",
    where:
      "Along walls, in small rooms, around columns and fixtures, and confirmation passes",
    specs:
      "400 to 4000 MHz; 25 cm scan width; 80 cm penetration depth in concrete",
  },
] as const;

const estimateFactors = [
  "The area and access",
  "Obstructions such as racking, equipment or stored goods",
  "Paint marks or AR visualization",
  "Whether you need a written report, and whether you need it rushed",
  "A sewer camera inspection in the same visit",
  "Core-hole visual inspection",
  "Travel",
] as const;

function TextLink({
  href,
  children,
  className = linkClass,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = href.startsWith("http");
  if (external || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function AssetImage({
  webp,
  src,
  alt,
  width,
  height,
  className,
  priority = false,
}: {
  webp: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <picture>
      <source type="image/webp" srcSet={webp} />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
      />
    </picture>
  );
}

function PhoneLink({ className }: { className: string }) {
  return (
    <TextLink href={`tel:${site.phoneTel}`} className={className}>
      {phoneLabel}
    </TextLink>
  );
}

function StepNumber({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="absolute top-[1.15rem] left-[1.1rem] flex h-[2.2rem] w-[2.2rem] items-center justify-center rounded-full bg-brand font-display text-[1.15rem] font-extrabold text-white"
    >
      {children}
    </span>
  );
}

export default function VoidDetectionPage() {
  return (
    <>
      <VoidDetectionJsonLd faqs={faqs} />
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="grid-texture pointer-events-none absolute inset-0" />
        <Container className="relative grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2">
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-white/80">
              Void detection
            </p>
            <h1 className="font-display mt-3 max-w-xl text-4xl font-extrabold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Locate and mark voids under concrete slabs
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
              Structure Scan uses ground penetrating radar (GPR) to locate
              voids and washouts under concrete slabs in Winnipeg and beyond.
              It&apos;s most often needed after a watermain or plumbing leak. We
              mark them on the floor in pink or white paint, or show them in AR
              with no marks. You get a same-day jobsheet, a written GPR void
              investigation report in about a week, and optional camera
              inspection through core holes.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Get an estimate
              </ButtonLink>
              <span className="text-[1.0625rem] text-cream/85">
                or call <PhoneLink className={`${lightLinkClass} whitespace-nowrap`} />
                .
              </span>
            </div>
          </div>
          <figure className="flex justify-center">
            <AssetImage
              webp="/media/void-detection/slab-void-outline-pink-paint.webp"
              src="/media/void-detection/slab-void-outline-pink-paint.jpg"
              width={1200}
              height={810}
              priority
              alt="Void outline painted in pink on a concrete floor after a GPR scan, with VOID written inside the outline"
              className="h-auto w-auto max-w-full rounded-[1.25rem] shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
            />
          </figure>
        </Container>
      </section>

      <Section id="when-to-scan">
        <Container className="max-w-5xl!">
          <Breadcrumbs
            includeJsonLd={false}
            items={[
              { href: "/", label: "Home" },
              { href: "/services", label: "Services" },
              { href: "/services/void-detection", label: "Void Detection" },
            ]}
          />
          <Heading className="mt-8 text-3xl text-ink sm:text-4xl">
            When to scan for voids
          </Heading>
          <ul className="mt-8 grid list-none gap-3.5 p-0 md:grid-cols-3">
            {triggers.map((item, index) => (
              <li
                key={item}
                className={`relative rounded-2xl border py-4 pr-4 pl-12 font-medium leading-normal text-ink ${
                  index === 0
                    ? "border-brand bg-brand/7"
                    : "border-line bg-cream"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-[1.35rem] left-[1.1rem] h-3.5 w-3.5 rounded-full border-[3px] border-brand"
                />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="why-voids-form" className="bg-cream">
        <Container className="max-w-3xl!">
          <Heading className="text-3xl text-ink sm:text-4xl">
            Why voids form under slabs (and why Winnipeg sees them)
          </Heading>
          <Prose>
            <p className="mt-5">
              Most voids start with water. A watermain break, a leaking
              plumbing or sewer line, or poor drainage carries soil out from
              under the slab, and the concrete is left spanning a gap. Fill
              that wasn&apos;t compacted well when the building went up can
              settle over time and leave the same kind of space. In Winnipeg,
              clay subgrade adds to the problem: it swells when it&apos;s wet
              and shrinks as it dries, and frost moves it too. GPR shows where
              the soil is gone. The core-hole camera and a sewer inspection
              help show why.
            </p>
          </Prose>
        </Container>
      </Section>

      <Section id="how-it-works">
        <Container className="max-w-5xl!">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
            <div>
              <Heading className="text-3xl text-ink sm:text-4xl">
                How a void scan works
              </Heading>
              <ol className="mt-8 list-none space-y-4 p-0">
                {steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="relative rounded-[1.25rem] border border-line bg-paper py-5 pr-5 pl-[4.25rem] leading-relaxed text-muted"
                  >
                    <StepNumber>{index + 1}</StepNumber>
                    <strong className="font-semibold text-ink">{step.title}</strong>{" "}
                    {step.body}
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 text-[1.0625rem] text-muted">
                <ButtonLink href="/contact" variant="primary" size="md">
                  Get an estimate
                </ButtonLink>
                <span>
                  for a void scan, or call{" "}
                  <PhoneLink className="font-semibold whitespace-nowrap text-ink no-underline hover:text-brand" />
                  .
                </span>
              </div>
            </div>
            <figure className="lg:sticky lg:top-28 lg:mt-[4.5rem]">
              <AssetImage
                webp="/media/void-detection/slab-void-ar-overlay.webp"
                src="/media/void-detection/slab-void-ar-overlay.jpg"
                width={1600}
                height={1248}
                alt="Augmented-reality overlay of GPR data on a concrete slab, with a red area showing a void-like anomaly"
                className="h-auto w-full rounded-2xl bg-[#141414] shadow-[0_18px_40px_rgba(28,23,20,0.08)]"
              />
              <figcaption className="mt-3 text-center text-sm text-muted">
                AR overlay on the slab: the red area is a void-like anomaly,
                shown with no marks on the floor.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section id="what-you-get" className="bg-cream">
        <Container className="max-w-5xl!">
          <Heading className="text-3xl text-ink sm:text-4xl">What you get</Heading>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {deliverables.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-line border-l-4 border-l-brand bg-white p-6"
              >
                <p className="leading-relaxed text-muted">
                  <strong className="mb-1.5 block font-display text-xl font-bold tracking-tight text-ink">
                    {item.title}
                  </strong>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
            <div>
              <Heading
                as="h3"
                className="mt-12 text-2xl text-ink sm:text-[1.75rem]"
              >
                The GPR void investigation report
              </Heading>
              <Prose>
                <p className="mt-4">
                  The written report gives you a record of what the scan showed
                  and where to go next. It includes:
                </p>
              </Prose>
              <ol className="mt-5 list-none space-y-2.5 p-0">
                {reportItems.map((item, index) => (
                  <li
                    key={item}
                    className="relative rounded-[0.9rem] border border-line bg-white py-3 pr-4 pl-12 text-[0.95rem] leading-normal text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 left-3 flex h-6 w-6 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-cream"
                    >
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
              <Prose>
                <p className="mt-6">
                  The report is written for owners, contractors and engineers to
                  plan the next step. It isn&apos;t stamped.
                </p>
              </Prose>
            </div>
            <figure className="lg:sticky lg:top-28 lg:mt-[4.5rem]">
              <AssetImage
                webp="/media/void-detection/slab-void-plan-view-amplitude-map.webp"
                src="/media/void-detection/slab-void-plan-view-amplitude-map.jpg"
                width={811}
                height={1027}
                alt="Plan-view GPR amplitude map with a red band of voiding across the regular pattern of the slab reinforcing mesh"
                className="mx-auto block h-auto max-h-[36rem] w-auto max-w-full rounded-2xl bg-[#141414] shadow-[0_18px_40px_rgba(28,23,20,0.08)]"
              />
              <figcaption className="mt-3 text-center text-sm text-muted">
                Plan-view amplitude map: a red band of voiding over the slab
                mesh pattern.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section id="core-hole-inspection">
        <Container className="max-w-3xl!">
          <Heading className="text-3xl text-ink sm:text-4xl">
            Confirm it: visual inspection through core holes
          </Heading>
          <Prose>
            <blockquote className="mt-5 border-l-4 border-brand py-1 pl-5 font-medium text-ink">
              <p>
                GPR shows where a void is and how far it spreads across the
                floor. It doesn&apos;t show how deep the gap goes. That&apos;s
                what the core-hole camera is for.
              </p>
            </blockquote>
            <p>
              At the spots the scan flags, we arrange small confirmation cores,
              and the coring is included in your estimate. We then put an
              inspection camera into each hole to see the gap under the slab
              and give a visual estimate of how deep it is. That visual
              estimate helps you and your contractor decide whether the area
              should be filled, lifted, or removed and replaced.
            </p>
          </Prose>
        </Container>
        <Container className="max-w-5xl!">
          <figure className="mt-8">
            <AssetImage
              webp="/media/void-detection/core-hole-camera-gap-under-slab.webp"
              src="/media/void-detection/core-hole-camera-gap-under-slab.jpg"
              width={1600}
              height={725}
              alt="Camera view through a core hole into the gap between the underside of a slab and the soil below"
              className="h-auto w-full rounded-2xl bg-[#141414] shadow-[0_18px_40px_rgba(28,23,20,0.08)]"
            />
            <figcaption className="mt-3 text-center text-sm text-muted">
              Camera view through a core hole into the gap under the slab.
            </figcaption>
          </figure>
        </Container>
      </Section>

      <Section id="sewer-camera" className="bg-cream">
        <Container className="max-w-3xl!">
          <Heading className="text-3xl text-ink sm:text-4xl">
            Find the cause: GPR plus sewer camera in one visit
          </Heading>
          <Prose>
            <p className="mt-5">
              When a leak caused the void, filling it without fixing the source
              can leave you with the same problem later. In one visit, the GPR
              scan maps the void, and our sewer camera with a locatable sonde
              inspects the drain lines through the cleanouts. Breaks, blockages
              and refusal points are marked on the slab above them, so you can
              see how the void and the lines relate. Learn more about our{" "}
              <TextLink href="/services/sewer-camera">
                sewer camera inspections
              </TextLink>
              .
            </p>
          </Prose>
        </Container>
      </Section>

      <Section id="before-slab-lifting">
        <Container className="max-w-3xl!">
          <Heading className="text-3xl text-ink sm:text-4xl">
            Scanning before slab jacking, lifting or foam injection
          </Heading>
          <Prose>
            <p className="mt-5">
              Slab lifting and foam injection work best when the ports go into
              the void and miss everything else in the slab. Before ports are
              drilled, we map the void footprint along with rebar, post-tension
              cables, conduits and in-floor heat lines, and we confirm slab
              thickness. Post-tensioned slabs especially need a scan before any
              drilling.
            </p>
            <p>
              This is useful for lifting and foam contractors and for the owners
              who hire them. For scan-and-mark work on embedded features before
              drilling or cutting, see{" "}
              <TextLink href="/services/concrete-scanning">
                concrete scanning
              </TextLink>
              .
            </p>
          </Prose>
        </Container>
      </Section>

      <Section id="outdoor-and-structures" className="bg-cream">
        <Container className="max-w-5xl!">
          <Heading className="text-3xl text-ink sm:text-4xl">
            Sidewalks, parking lots, parkades and liners
          </Heading>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <div className="rounded-3xl border border-line bg-white p-6">
              <p className="leading-relaxed text-muted">
                <strong className="mb-1.5 block font-display text-xl font-bold tracking-tight text-ink">
                  Sidewalks, driveways and parking lots:
                </strong>
                we scan for voids under outdoor slabs and pavement, with GNSS
                positioning and CAD or KMZ files available.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-white p-6">
              <p className="leading-relaxed text-muted">
                <strong className="mb-1.5 block font-display text-xl font-bold tracking-tight text-ink">
                  Parkade slabs:
                </strong>
                we scan parkade slabs for voids as part of a wider condition
                assessment. See{" "}
                <TextLink href="/services/advanced-gpr">advanced GPR</TextLink>.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-white p-6">
              <p className="leading-relaxed text-muted">
                <strong className="mb-1.5 block font-display text-xl font-bold tracking-tight text-ink">
                  Tunnel and culvert liners and walls:
                </strong>
                we scan for voids behind the liner.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="limits">
        <Container className="max-w-5xl!">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
            <div>
              <Heading className="text-3xl text-ink sm:text-4xl">
                What GPR can and can&apos;t tell you
              </Heading>
              <Prose>
                <p className="mt-5">
                  GPR shows where conditions under a slab change. Reading it
                  well means being clear about its limits, and our reports state
                  them.
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  {limits.map((item) => (
                    <li key={item.lead}>
                      <strong className="font-semibold text-ink">{item.lead}</strong>
                      {item.rest}
                    </li>
                  ))}
                </ul>
                <p className="font-semibold text-ink">
                  No scan can promise to find every void. That&apos;s why we
                  note site conditions in the report and recommend confirmation
                  before repairs.
                </p>
              </Prose>
            </div>
            <figure className="lg:sticky lg:top-28 lg:mt-[4.5rem]">
              <AssetImage
                webp="/media/void-detection/slab-void-gpr-grid-scan.webp"
                src="/media/void-detection/slab-void-gpr-grid-scan.jpg"
                width={715}
                height={1055}
                alt="GPR grid scan of a slab with a bright area showing a void below the slab, with distance markings in inches"
                className="mx-auto block h-auto max-h-[36rem] w-auto max-w-full rounded-2xl bg-[#141414] shadow-[0_18px_40px_rgba(28,23,20,0.08)]"
              />
              <figcaption className="mt-3 text-center text-sm text-muted">
                GPR grid scan showing a void-like area below a slab.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section id="equipment" className="bg-cream">
        <Container className="max-w-5xl!">
          <Heading className="text-3xl text-ink sm:text-4xl">Equipment</Heading>
          <Prose>
            <p className="mt-5">
              We use a combination of two Proceq units, chosen for the space.
            </p>
          </Prose>
          <div className="mt-6 hidden overflow-x-auto rounded-3xl border border-line bg-paper md:block">
            <table className="w-full border-collapse text-left text-[0.9rem]">
              <caption className="sr-only">Void detection equipment</caption>
              <thead>
                <tr className="border-b border-line text-ink">
                  <th
                    scope="col"
                    className="px-4 py-3 font-display text-base font-semibold"
                  >
                    Unit
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-display text-base font-semibold"
                  >
                    Where we use it
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-display text-base font-semibold"
                  >
                    Key published specs
                  </th>
                </tr>
              </thead>
              <tbody>
                {equipment.map((item) => (
                  <tr key={item.name} className="border-b border-line last:border-b-0">
                    <th
                      scope="row"
                      className="w-52 px-4 py-4 align-top font-display text-[1.05rem] font-bold text-ink"
                    >
                      {item.name}
                    </th>
                    <td className="px-4 py-4 align-top text-muted">{item.where}</td>
                    <td className="px-4 py-4 align-top text-muted">{item.specs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 space-y-3 md:hidden">
            {equipment.map((item) => (
              <article
                key={item.name}
                className="rounded-3xl border border-line bg-paper p-4"
              >
                <Heading as="h3" className="text-lg text-ink">
                  {item.name}
                </Heading>
                <dl className="mt-3 space-y-2 text-sm">
                  <div>
                    <dt className="text-muted">Where we use it</dt>
                    <dd className="font-medium text-ink">{item.where}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Key published specs</dt>
                    <dd className="font-medium text-ink">{item.specs}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <Prose>
            <p className="mt-6">
              Engineers who want more detail on the equipment can see our{" "}
              <TextLink href="/services/advanced-gpr">advanced GPR</TextLink>{" "}
              page.
            </p>
          </Prose>
        </Container>
      </Section>

      <Section id="recent-work">
        <Container className="max-w-5xl!">
          <Heading className="text-3xl text-ink sm:text-4xl">
            Recent void work
          </Heading>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <article className="rounded-[1.25rem] border border-line border-t-4 border-t-brand bg-cream px-5 pt-5 pb-6 text-[0.975rem] leading-relaxed text-muted">
              <Heading as="h3" className="text-[1.2rem] leading-tight text-ink">
                Slab-on-grade after a watermain break, Winnipeg.
              </Heading>
              <p className="mt-2.5">
                Floor scanned with a GS9000 in a series of area scans. Void-like
                zones were painted on the floor the same day. The report
                separated the main washout around the break from smaller, likely
                unrelated pockets, and showed most of the floor without
                widespread voiding. It ranked each area for confirmation before
                repairs.
              </p>
            </article>
            <article className="rounded-[1.25rem] border border-line border-t-4 border-t-brand bg-cream px-5 pt-5 pb-6 text-[0.975rem] leading-relaxed text-muted">
              <Heading as="h3" className="text-[1.2rem] leading-tight text-ink">
                Commercial floor for a prospective buyer, Winnipeg.
              </Heading>
              <p className="mt-2.5">
                Whole-floor GPR scan with AR overlays. A sewer camera went
                through the accessible cleanouts in the same visit, and problem
                spots were marked on the slab. Small cores were then cut at the
                flagged spots, and a camera was used to inspect the gaps under
                the slab.
              </p>
            </article>
            <article className="rounded-[1.25rem] border border-line border-t-4 border-t-brand bg-cream px-5 pt-5 pb-6 text-[0.975rem] leading-relaxed text-muted">
              <Heading as="h3" className="text-[1.2rem] leading-tight text-ink">
                Large industrial floor, Manitoba.
              </Heading>
              <p className="mt-2.5">
                Voids mapped alongside conduits, thickened pads and drain lines
                in a GS9000 and GP8100 survey. See{" "}
                <TextLink href="/services/advanced-gpr">advanced GPR</TextLink>.
              </p>
            </article>
          </div>
        </Container>
      </Section>

      <Section id="service-area" className="bg-cream">
        <Container className="max-w-3xl!">
          <Heading className="text-3xl text-ink sm:text-4xl">
            Service area and estimates
          </Heading>
          <Prose>
            <p className="mt-5">
              We&apos;re based in Winnipeg and work across Manitoba,
              Saskatchewan, Ontario, Nunavut and the Northwest Territories.
            </p>
            <p>
              Every void survey is estimated case by case. There&apos;s no
              minimum area. What shapes your estimate:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              {estimateFactors.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              For more on how scanning is estimated, see{" "}
              <TextLink href="/services/concrete-scanning/cost">
                concrete scanning costs
              </TextLink>
              .
            </p>
          </Prose>
        </Container>
      </Section>

      <Section id="faq">
        <Container className="max-w-3xl!">
          <Heading className="text-3xl text-ink sm:text-4xl">FAQ</Heading>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-3xl border border-line bg-cream p-5"
              >
                <Heading as="h3" className="text-xl text-ink">
                  {faq.question}
                </Heading>
                <p className="mt-2 leading-relaxed text-muted">{faq.answer}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <section className="bg-paper py-16">
        <Container className="max-w-3xl!">
          <div className="rounded-3xl bg-brand px-6 py-12 text-white sm:px-10">
            <Heading className="text-3xl text-white sm:text-4xl">
              Get an estimate
            </Heading>
            <p className="mt-3 max-w-2xl text-white/90">
              Tell us about the floor, what happened (leak, settling, lifting
              job) and roughly how big the area is, and we&apos;ll come back
              with an estimate.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contact" variant="cream">
                Get an estimate
              </ButtonLink>
              <p className="min-w-0 flex-1 basis-72 leading-relaxed text-white/90">
                or call{" "}
                <PhoneLink className="font-semibold whitespace-nowrap text-white no-underline" />
                . You can also email{" "}
                <TextLink href={`mailto:${site.email}`} className={lightLinkClass}>
                  {site.email}
                </TextLink>
                .
              </p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            <strong className="font-semibold text-ink">Sources:</strong>{" "}
            <TextLink href="https://infotechnology.fhwa.dot.gov/ground-penetrating-radar-defect-detection-concrete/">
              FHWA InfoTechnology, GPR defect detection in concrete
            </TextLink>
            ,{" "}
            <TextLink href="https://infotechnology.fhwa.dot.gov/ground-penetrating-radar-void/">
              FHWA InfoTechnology, GPR void detection
            </TextLink>
            ,{" "}
            <TextLink href="https://prdtimdxfersta01.blob.core.windows.net/foundation/guidelines/MTO%20Guideline%20for%20Geophysical%20Investigation%20Services%20%28V1.1%20July%202026%29.pdf">
              MTO Guideline for Geophysical Investigation Services v1.1
            </TextLink>
            ,{" "}
            <TextLink href="https://www.acpa.org/wp-content/uploads/2019/02/Slab-Stabilization-Guide-TB018P.pdf">
              ACPA Slab Stabilization Guidelines
            </TextLink>
            , ACI 228.2R-13, Screening Eagle product pages for the{" "}
            <TextLink href="https://www.screeningeagle.com/en/products/proceq-gs9000">
              GS9000
            </TextLink>{" "}
            and{" "}
            <TextLink href="https://www.screeningeagle.com/en/products/proceq-gp8100">
              GP8100
            </TextLink>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
