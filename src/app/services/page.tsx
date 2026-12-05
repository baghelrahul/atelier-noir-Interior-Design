import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Integrated architectural and interior design services: Residential Interiors, Commercial Interiors, Architectural Planning, and Bespoke Styling.",
};

const DISCIPLINES = [
  {
    num: "01 · PRIVATE RESIDENCES",
    title: "Luxury Residential Interior Design",
    body: "Full-scope interior architecture and bespoke living environments for villas, historic townhouses, and contemporary penthouses.",
    bullets: [
      "Spatial reconfiguration & interior architecture",
      "Custom kitchen, bath & millwork design",
      "Lighting choreography & material specification",
    ],
    img: "/images/an-25.webp",
    alt: "Luxury residential dining and living interior",
    reverse: false,
  },
  {
    num: "02 · HOSPITALITY & RETAIL",
    title: "Commercial Interior Design",
    body: "Atmospheric flagship boutiques, boutique hotels, and executive sanctuaries designed to elevate brand stature and guest experience.",
    bullets: [
      "Brand-aligned spatial storytelling",
      "Custom reception, display & hospitality joinery",
      "Acoustic, lighting & circulation planning",
    ],
    img: "/images/an-26.webp",
    alt: "Boutique hotel lobby with travertine reception",
    reverse: true,
  },
  {
    num: "03 · ARCHITECTURE",
    title: "Architectural Planning & Design",
    body: "New-build architectural concepts, heritage facade restorations, and seamless indoor-outdoor pavilions rooted in site and climate.",
    bullets: [
      "Feasibility studies & master planning",
      "Architectural massing & daylight modeling",
      "Tender documentation & site observation",
    ],
    img: "/images/an-27.webp",
    alt: "Contemporary minimalist villa architecture",
    reverse: false,
  },
  {
    num: "04 · CURATION",
    title: "Furniture, Styling & Decoration",
    body: "Turnkey FF&E curation, commissioned sculptural pieces, European gallery sourcing, and final editorial styling for completed spaces.",
    bullets: [
      "Bespoke furniture & textile procurement",
      "Fine art & collectible object curation",
      "White-glove installation & styling",
    ],
    img: "/images/an-28.webp",
    alt: "Curated luxury interior styling vignette",
    reverse: true,
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="pt-36 pb-16 bg-surface border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-6">
          <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
            DISCIPLINES &amp; CAPABILITIES
          </span>
          <h1 className="font-display text-4xl md:text-[68px] leading-[1.08] tracking-[-0.02em] font-normal text-on-surface max-w-4xl">
            Considered Design for{" "}
            <em className="italic font-normal">Exceptional</em> Spaces.
          </h1>
          <p className="font-body text-[17px] leading-relaxed text-on-surface-variant max-w-2xl">
            Our studio offers integrated architectural and interior design
            services—guiding every project with singular artistic direction from
            structural concept to final styling.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 mt-2 border-t border-outline">
            {[
              "01 · Residential Interiors",
              "02 · Commercial Interiors",
              "03 · Architectural Design",
              "04 · Bespoke Styling",
            ].map((label) => (
              <span
                key={label}
                className="font-label text-xs tracking-[0.13em] uppercase text-on-surface"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-20">
          {DISCIPLINES.map((d) => (
            <div
              key={d.num}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-7 overflow-hidden ${
                  d.reverse ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={d.img}
                  alt={d.alt}
                  width={1200}
                  height={900}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div
                className={`lg:col-span-5 flex flex-col gap-4 ${
                  d.reverse ? "lg:order-1" : ""
                }`}
              >
                <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark">
                  {d.num}
                </span>
                <h2 className="font-headline text-3xl md:text-4xl text-on-surface">
                  {d.title}
                </h2>
                <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                  {d.body}
                </p>
                <ul className="flex flex-col gap-1.5 font-body text-sm text-on-surface-variant pt-1">
                  {d.bullets.map((b) => (
                    <li key={b}>· {b}</li>
                  ))}
                </ul>
                <div className="pt-3">
                  <Link
                    href="/service-details/"
                    className="inline-flex items-center gap-2 text-on-surface border-b border-on-surface pb-1 font-label text-xs font-medium uppercase tracking-widest hover:text-accent-dark hover:border-accent-dark transition-colors"
                  >
                    <span>Explore Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-28 bg-surface-secondary">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
                MATERIALITY &amp; FINISHES
              </span>
              <h2 className="font-headline text-[30px] md:text-[42px] leading-[1.15] text-on-surface">
                A Tactile Library of Stone, Timber &amp; Bronze.
              </h2>
              <p className="font-body text-[17px] leading-relaxed text-on-surface-variant">
                Every commission is anchored by a custom physical material
                box—pairing Roman travertine, smoked European walnut, limewash
                plaster, and unlacquered brass.
              </p>
            </div>
            <div className="lg:col-span-7">
              <Image
                src="/images/an-33.webp"
                alt="Architectural material board with travertine, walnut, bronze, and boucle"
                width={1200}
                height={750}
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-outline-subtle pt-8">
            {[
              { n: "01", t: "Discover", b: "Brief alignment, site survey, and architectural feasibility." },
              { n: "02", t: "Concept", b: "Spatial narrative, 3D studies, and physical material boards." },
              { n: "03", t: "Design", b: "Detailed construction drawings, joinery, and FF&E procurement." },
              { n: "04", t: "Deliver", b: "Artisan coordination, installation, and final styling." },
            ].map((p) => (
              <div key={p.n} className="flex flex-col gap-2">
                <span className="font-display text-2xl text-accent-dark">{p.n}</span>
                <h3 className="font-display text-2xl text-on-surface">{p.t}</h3>
                <p className="font-body text-sm text-on-surface-variant">{p.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-28 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 text-center flex flex-col items-center gap-6">
          <blockquote className="font-display text-[26px] md:text-[36px] leading-[1.2] text-on-surface max-w-3xl">
            &ldquo;Working with ATELIER NOIR felt effortless—their discipline turned a complex restoration into a serene, deeply livable home.&rdquo;
          </blockquote>
          <p className="font-label text-xs tracking-[0.13em] uppercase text-on-surface-variant">
            CLAIRE LINDQVIST · PALAZZO BRERA, MILAN
          </p>
          <Link
            href="/contact/"
            className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 font-label text-xs font-medium uppercase tracking-widest hover:bg-accent-dark transition-colors"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
