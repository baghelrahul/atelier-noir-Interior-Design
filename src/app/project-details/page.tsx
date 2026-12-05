import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Villa Bellagio — Lake Como Case Study",
  description:
    "Complete architectural and interior transformation of a 640 SQM lakeside residence in Lake Como, Italy by ATELIER NOIR.",
};

export default function ProjectDetailsPage() {
  return (
    <>
      <section className="pt-36 pb-16 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-5">
          <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
            CASE STUDY · RESIDENTIAL INTERIORS
          </span>
          <h1 className="font-display text-5xl md:text-[72px] leading-[1.05] font-normal text-on-surface">
            Villa <em className="italic font-normal">Bellagio</em>
          </h1>
          <p className="font-label text-xs tracking-[0.13em] uppercase text-on-surface-variant">
            Lake Como, Italy · 640 SQM · Completed 2025
          </p>
          <Image
            src="/images/an-49.webp"
            alt="Villa Bellagio lakeside living room in Lake Como"
            width={1600}
            height={900}
            priority
            className="w-full aspect-[16/9] object-cover mt-4"
          />
        </div>
      </section>

      <section className="py-12 md:py-20 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              PROJECT OVERVIEW
            </span>
            <h2 className="font-headline text-[30px] md:text-[42px] leading-[1.15] text-on-surface">
              Quiet Stone Architecture Framing the Water.
            </h2>
            <p className="font-body text-[17px] leading-relaxed text-on-surface-variant">
              Perched above the western shore of Lake Como, Villa Bellagio is a
              complete architectural and interior transformation of a 1960s
              lakeside residence. Our mandate was to open the floorplate to
              panoramic water views while grounding the interiors in warm,
              tactile Italian stone.
            </p>
            <p className="font-body text-[17px] leading-relaxed text-on-surface-variant">
              By removing non-structural partitions and introducing monolithic
              travertine thresholds, natural light now travels uninterrupted
              from the garden courtyard to the lakefront terrace.
            </p>
          </div>

          <div className="lg:col-span-5 p-8 border border-outline bg-surface-secondary flex flex-col">
            {[
              { l: "LOCATION", v: "Lake Como, Italy" },
              { l: "PROJECT TYPE", v: "Private Residence" },
              { l: "AREA", v: "640 SQM" },
              { l: "COMPLETION YEAR", v: "2025" },
            ].map((m, idx) => (
              <div
                key={m.l}
                className={`flex flex-col gap-1 py-4 ${
                  idx > 0 ? "border-t border-outline" : "pt-0"
                }`}
              >
                <span className="font-label text-[11px] tracking-[0.16em] uppercase text-on-surface-variant">
                  {m.l}
                </span>
                <span className="font-display text-2xl text-on-surface">{m.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface-secondary">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <Image
                src="/images/an-38.webp"
                alt="Custom fluted walnut kitchen with calacatta marble island"
                width={1200}
                height={750}
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-3">
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark">
                CULINARY ARCHITECTURE
              </span>
              <h3 className="font-display text-3xl text-on-surface">
                Fluted Walnut &amp; Calacatta
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                A monolithic marble island anchors the kitchen, complemented by
                custom-milled walnut cabinetry and concealed brass hardware.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <Image
                src="/images/an-43.webp"
                alt="Carved travertine soaking tub in primary bath"
                width={800}
                height={600}
                className="w-full aspect-[4/3] object-cover"
              />
              <p className="font-body text-sm text-on-surface-variant">
                Primary Bath — Carved Roman travertine tub with brushed bronze
                fittings.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Image
                src="/images/an-46.webp"
                alt="Primary bedroom suite with natural linen and plaster walls"
                width={800}
                height={600}
                className="w-full aspect-[4/3] object-cover"
              />
              <p className="font-body text-sm text-on-surface-variant">
                Primary Suite — Limewash plaster walls paired with Belgian linen
                upholstery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Image
              src="/images/an-33.webp"
              alt="Villa Bellagio stone, wood, and bronze material palette"
              width={800}
              height={600}
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              MATERIALS &amp; SOLUTIONS
            </span>
            <h2 className="font-headline text-[30px] md:text-[40px] leading-[1.15] text-on-surface">
              Tactile Continuity Across Levels
            </h2>
            <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
              To unify three stepped terraces, we specified continuous vein-cut
              travertine slabs indoors and out, paired with acoustic oak
              ceilings that soften lakefront reverberation.
            </p>
            <div className="grid grid-cols-3 gap-4 border-t border-outline pt-6 mt-2">
              {[
                { l: "STONE", v: "Honed Travertine" },
                { l: "TIMBER", v: "Smoked Walnut" },
                { l: "METAL", v: "Brushed Bronze" },
              ].map((mat) => (
                <div key={mat.l}>
                  <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark block">
                    {mat.l}
                  </span>
                  <span className="font-display text-xl text-on-surface">
                    {mat.v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-surface border-t border-outline">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <Link href="/projects/" className="group flex flex-col gap-1">
            <span className="inline-flex items-center gap-2 font-label text-[11px] tracking-[0.16em] uppercase text-on-surface-variant">
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous Project
            </span>
            <span className="font-display text-2xl text-on-surface group-hover:text-accent-dark transition-colors">
              Mayfair Flagship Gallery
            </span>
          </Link>
          <Link href="/projects/" className="group flex flex-col sm:items-end gap-1">
            <span className="inline-flex items-center gap-2 font-label text-[11px] tracking-[0.16em] uppercase text-on-surface-variant">
              Next Project
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <span className="font-display text-2xl text-on-surface group-hover:text-accent-dark transition-colors">
              Palazzo Brera
            </span>
          </Link>
        </div>
      </section>

      <section className="py-20 bg-surface-dark text-on-surface-dark text-center">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col items-center gap-6">
          <h2 className="font-display text-[32px] md:text-[54px] font-normal">
            Envisioning a Residence of Your Own?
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
