import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FaqAccordion } from "@/components/sections/faq-accordion";

export const metadata: Metadata = {
  title: "Luxury Residential Interior Design",
  description:
    "Full-scope residential interior architecture, custom millwork, stone specification, and bespoke FF&E curation by ATELIER NOIR.",
};

export default function ServiceDetailsPage() {
  return (
    <>
      <section className="pt-36 pb-16 bg-surface border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-6">
          <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
            SERVICE 01 · RESIDENTIAL INTERIORS
          </span>
          <h1 className="font-display text-4xl md:text-[68px] leading-[1.08] tracking-[-0.02em] font-normal text-on-surface max-w-4xl">
            Luxury <em className="italic font-normal">Residential</em> Interior Design
          </h1>
          <p className="font-body text-[17px] leading-relaxed text-on-surface-variant max-w-2xl">
            Creating serene, deeply personal private residences where architectural
            proportion, tactile stone, and custom craftsmanship elevate daily rituals.
          </p>
          <Image
            src="/images/an-25.webp"
            alt="Luxury residential dining and living interior"
            width={1600}
            height={900}
            priority
            className="w-full aspect-[16/9] object-cover mt-4"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-outline pt-6 mt-2">
            {[
              { l: "TYPICAL TIMELINE", v: "8 – 18 Months" },
              { l: "LEAD PRINCIPAL", v: "Sofia Valenti" },
              { l: "SCOPE", v: "Architecture & FF&E" },
              { l: "REGIONS", v: "Europe & Worldwide" },
            ].map((m) => (
              <div key={m.l} className="flex flex-col gap-1">
                <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark">
                  {m.l}
                </span>
                <span className="font-display text-2xl text-on-surface">{m.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              STUDIO APPROACH
            </span>
            <h2 className="font-headline text-[30px] md:text-[42px] leading-[1.15] text-on-surface">
              Architecture From the Inside Out.
            </h2>
            <p className="font-body text-[17px] leading-relaxed text-on-surface-variant">
              Whether restoring a 19th-century Milanese palazzo or shaping a new
              waterfront villa, we begin with how daylight enters the floorplate
              and how rooms connect to one another.
            </p>
            <p className="font-body text-[17px] leading-relaxed text-on-surface-variant">
              Every threshold, ceiling plane, and custom joinery elevation is
              resolved as a unified architectural gesture before furniture or art
              is introduced.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="p-8 border border-outline bg-surface-secondary flex flex-col gap-3">
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark">
                CHALLENGE &amp; SOLUTION
              </span>
              <h3 className="font-display text-2xl text-on-surface">
                Balancing Heritage Structure with Modern Living
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                Historic residences often suffer from fragmented rooms and
                concealed mechanical systems. We introduce discreet architectural
                portals and concealed climate integration while preserving
                original plasterwork and timber proportions.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark">
                DELIVERABLES
              </span>
              <h3 className="font-display text-2xl text-on-surface">
                Key Scope &amp; Deliverables
              </h3>
              <ul className="flex flex-col gap-2 font-body text-[15px] text-on-surface-variant">
                <li>· Full architectural interior drawings &amp; 3D visualizations</li>
                <li>· Custom kitchen, bathroom &amp; wardrobe millwork packages</li>
                <li>· Lighting design, stone selection &amp; hardware schedules</li>
                <li>· Bespoke FF&amp;E sourcing, procurement &amp; final styling</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface-secondary">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-8">
          <div>
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark block mb-2">
              COMPLETED SPACES
            </span>
            <h2 className="font-headline text-[30px] md:text-[42px] text-on-surface">
              Residential Environments
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Image
              src="/images/an-38.webp"
              alt="Contemporary luxury kitchen with calacatta marble island"
              width={800}
              height={600}
              className="w-full aspect-[4/3] object-cover"
            />
            <Image
              src="/images/an-43.webp"
              alt="Minimalist bathroom with carved travertine soaking tub"
              width={800}
              height={600}
              className="w-full aspect-[4/3] object-cover"
            />
            <Image
              src="/images/an-46.webp"
              alt="Serene master bedroom suite with natural linen"
              width={800}
              height={600}
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              RELATED CASE STUDIES
            </span>
            <h2 className="font-headline text-3xl text-on-surface">
              Featured Residential Works
            </h2>
            <Link href="/project-details/" className="group flex flex-col gap-3 mt-2">
              <div className="overflow-hidden">
                <Image
                  src="/images/an-49.webp"
                  alt="Villa Bellagio Lake Como"
                  width={800}
                  height={500}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-600 group-hover:scale-[1.02]"
                />
              </div>
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark">
                LAKE COMO · ITALY
              </span>
              <h3 className="font-display text-2xl text-on-surface">
                Villa Bellagio
              </h3>
            </Link>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-headline text-3xl text-on-surface mb-2">
              Commission Inquiries
            </h2>
            <FaqAccordion />
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface-dark text-on-surface-dark text-center">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col items-center gap-6">
          <h2 className="font-display text-[32px] md:text-[54px] font-normal">
            Discuss Your Upcoming Residence.
          </h2>
          <Link
            href="/contact/"
            className="inline-flex items-center justify-center bg-surface text-on-surface px-8 py-4 font-label text-xs font-medium uppercase tracking-widest hover:bg-warm-beige transition-colors"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
