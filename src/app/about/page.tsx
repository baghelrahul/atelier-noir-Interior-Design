import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Founded in Milan in 2012, ATELIER NOIR unites architectural rigor with tactile warmth across Europe, North America, and Japan.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-36 pb-16 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-6">
          <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
            ABOUT THE STUDIO
          </span>
          <h1 className="font-display text-4xl md:text-[68px] leading-[1.08] tracking-[-0.02em] font-normal text-on-surface max-w-4xl">
            A Studio Driven by
            <br />
            <em className="italic font-normal">Design, Detail</em> &amp; Purpose.
          </h1>
          <p className="font-body text-[17px] leading-relaxed text-on-surface-variant max-w-2xl">
            Founded in Milan in 2012, ATELIER NOIR unites architectural rigor
            with tactile warmth across Europe, North America, and Japan.
          </p>

          <div className="mt-4 overflow-hidden">
            <Image
              src="/images/an-19.webp"
              alt="Sunlit minimalist architectural gallery space in travertine and oak"
              width={1600}
              height={900}
              priority
              className="w-full aspect-[16/9] object-cover"
            />
          </div>

          <div className="border-y border-outline py-6 mt-4 flex flex-wrap items-center justify-between gap-6">
            <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-variant">
              INTERNATIONAL RECOGNITION
            </span>
            <div className="flex flex-wrap gap-8 md:gap-12 font-display text-[22px] text-on-surface">
              <span>AD100 Honoree</span>
              <span>Wallpaper* Design Award</span>
              <span>Elle Decor A-List</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-28 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              OUR STORY
            </span>
            <h2 className="font-headline text-[30px] md:text-[42px] leading-[1.15] text-on-surface">
              Architecture as Quiet Storytelling.
            </h2>
            <p className="font-body text-[17px] leading-relaxed text-on-surface-variant">
              ATELIER NOIR began as a collaboration between architects and
              master cabinetmakers who shared a conviction: true luxury is never
              loud. It lives in honest materials, calibrated daylight, and rooms
              that feel immediately restorative.
            </p>
            <p className="font-body text-[17px] leading-relaxed text-on-surface-variant">
              Today, our multidisciplinary team in Milan and London oversees
              private residences, cultural institutions, and boutique
              hospitality projects—guiding every commission from initial
              architectural massing to custom furniture fabrication.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Image
              src="/images/an-20.webp"
              alt="Curved limestone archway and warm oak paneling inside an ATELIER NOIR commission"
              width={800}
              height={1067}
              className="w-full aspect-[3/4] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-28 bg-surface-secondary">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-12">
          <div className="flex flex-col gap-3">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              MISSION &amp; VISION
            </span>
            <h2 className="font-headline text-[30px] md:text-[42px] text-on-surface">
              Crafted for Longevity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 border border-outline-subtle bg-surface flex flex-col gap-3">
              <h3 className="font-display text-3xl text-on-surface">
                Our Mission
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                To shape deeply personal architectural and interior environments
                through disciplined spatial planning, enduring natural
                materials, and bespoke European craftsmanship.
              </p>
            </div>
            <div className="p-8 border border-outline-subtle bg-surface flex flex-col gap-3">
              <h3 className="font-display text-3xl text-on-surface">
                Our Vision
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                A built world where quiet restraint replaces excess—where every
                residence and public space ages with grace, dignity, and
                unmistakable sense of place.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-outline-subtle">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark block mb-8">
              DESIGN VALUES
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  n: "01",
                  t: "Timeless Design",
                  b: "Measured proportions and classical clarity that outlive fleeting stylistic trends.",
                },
                {
                  n: "02",
                  t: "Considered Details",
                  b: "Shadow gaps, mitered stone edges, and custom hardware resolved to the millimeter.",
                },
                {
                  n: "03",
                  t: "Authentic Materials",
                  b: "Quarry-sourced travertine, solid walnut, limewash plaster, and unbleached linen.",
                },
                {
                  n: "04",
                  t: "Personal Experiences",
                  b: "Spaces choreographed around the rituals, collections, and rhythm of each client.",
                },
              ].map((v) => (
                <div key={v.n} className="flex flex-col gap-2">
                  <span className="font-display text-2xl text-accent-dark">
                    {v.n}
                  </span>
                  <h3 className="font-display text-2xl text-on-surface">{v.t}</h3>
                  <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                    {v.b}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-28 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-12">
          <div className="flex flex-col gap-3">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              LEADERSHIP
            </span>
            <h2 className="font-headline text-[30px] md:text-[42px] text-on-surface">
              The Creative Principals.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                img: "/images/an-21.webp",
                name: "Sofia Valenti",
                role: "Founding Principal & Architect",
              },
              {
                img: "/images/an-22.webp",
                name: "Lorenzo Conti",
                role: "Partner & Creative Director",
              },
              {
                img: "/images/an-23.webp",
                name: "Camille Laurent",
                role: "Head of Bespoke Styling",
              },
            ].map((p) => (
              <article key={p.name} className="flex flex-col gap-3">
                <Image
                  src={p.img}
                  alt={`${p.name}, ${p.role}`}
                  width={600}
                  height={800}
                  className="w-full aspect-[3/4] object-cover mb-2"
                />
                <h3 className="font-display text-2xl text-on-surface">
                  {p.name}
                </h3>
                <p className="font-body text-sm text-on-surface-variant">
                  {p.role}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-dark text-on-surface-dark py-16 border-b border-warm-beige/20">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { num: "14+", lbl: "Years of Practice" },
            { num: "85", lbl: "Completed Commissions" },
            { num: "12", lbl: "Countries Worldwide" },
            { num: "18", lbl: "Design Accolades" },
          ].map((s) => (
            <div key={s.lbl} className="flex flex-col gap-1">
              <span className="font-display text-5xl text-on-surface-dark tabular-nums">
                {s.num}
              </span>
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-on-surface-dark-muted">
                {s.lbl}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="relative py-24 md:py-32 bg-surface-dark text-on-surface-dark overflow-hidden">
        <Image
          src="/images/an-24.webp"
          alt=""
          width={1600}
          height={1000}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-surface-dark/70" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 text-center flex flex-col items-center gap-6">
          <span className="font-label text-xs tracking-[0.13em] uppercase text-on-surface-dark">
            BEGIN A CONVERSATION
          </span>
          <h2 className="font-display text-[32px] md:text-[54px] leading-[1.1] font-normal max-w-2xl">
            Every Great Space Begins with a{" "}
            <em className="italic font-normal">Shared Vision.</em>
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
