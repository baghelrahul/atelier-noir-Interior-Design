import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { TestimonialsCarousel } from "@/components/sections/testimonials-carousel";

export const metadata: Metadata = {
  title: "ATELIER NOIR — Luxury Architecture & Interior Design Studio",
  description:
    "International interior design and architecture practice in Milan and London crafting private residences, cultural spaces, and boutique hospitality destinations.",
};

export default function HomePage() {
  return (
    <>
      {/* Section 1: Immersive Hero */}
      <section className="relative min-h-screen flex items-end bg-surface-dark text-on-surface-dark overflow-hidden">
        <Image
          src="/images/an-24.webp"
          alt="Contemporary luxury living room with honed travertine stone and warm walnut wood"
          width={1600}
          height={1000}
          priority
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/95 via-surface-dark/70 to-surface-dark/60" />

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 pt-32 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
            <div className="lg:col-span-9 flex flex-col gap-6">
              <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-on-surface-dark">
                MILAN · LONDON · INTERNATIONAL
              </span>
              <h1 className="font-display text-[38px] md:text-[68px] leading-[1.08] tracking-[-0.02em] font-normal text-on-surface-dark text-balance">
                Designing Spaces.
                <br />
                <em className="italic font-normal">Defining</em> Experiences.
              </h1>
              <p className="font-body text-[17px] leading-relaxed text-on-surface-dark max-w-prose">
                Thoughtful interiors. Timeless architecture. Exceptional living.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/projects/"
                  className="inline-flex items-center justify-center bg-surface text-on-surface px-8 py-4 font-label text-xs font-medium uppercase tracking-widest transition-colors duration-250 hover:bg-warm-beige"
                >
                  Explore Our Work
                </Link>
                <Link
                  href="/about/"
                  className="inline-flex items-center justify-center bg-transparent text-on-surface-dark border border-on-surface-dark px-8 py-4 font-label text-xs font-medium uppercase tracking-widest transition-colors duration-250 hover:bg-surface hover:text-on-surface"
                >
                  Discover Our Studio
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-warm-beige/30 pt-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-dark">
              FEATURED COMMISSION · VILLA BELLAGIO, LAKE COMO
            </span>
            <a
              href="#studio-intro"
              className="inline-flex items-center gap-2 text-on-surface-dark hover:text-warm-beige transition-colors duration-250"
            >
              <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase">
                Scroll to Explore
              </span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Press Recognition Strip */}
      <section className="bg-surface border-b border-outline py-6">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-6">
          <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-variant">
            RECOGNIZED BY
          </span>
          <div className="flex flex-wrap items-center gap-8 md:gap-12">
            <span className="font-display text-[22px] text-on-surface">
              Architectural Digest
            </span>
            <span className="font-display text-[22px] text-on-surface">
              Wallpaper*
            </span>
            <span className="font-display text-[22px] text-on-surface">
              Elle Decor
            </span>
            <span className="font-display text-[22px] text-on-surface">
              Frame
            </span>
          </div>
        </div>
      </section>

      {/* Section 2: Studio Introduction */}
      <section id="studio-intro" className="py-16 md:py-32 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="overflow-hidden">
                <Image
                  src="/images/an-20.webp"
                  alt="Architectural foyer with curved limestone archways and warm oak paneling"
                  width={800}
                  height={1067}
                  className="w-full aspect-[3/4] object-cover transition-transform duration-600 ease-out hover:scale-[1.02]"
                />
              </div>
              <div className="hidden md:block w-56 lg:w-64 mt-6 lg:mt-0 lg:absolute lg:-bottom-10 lg:-right-10 p-2 border border-outline bg-surface overflow-hidden">
                <Image
                  src="/images/an-55.webp"
                  alt="Sculptural walnut lounge chair beside a travertine plinth"
                  width={400}
                  height={400}
                  className="w-full aspect-square object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-6">
              <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
                THE STUDIO
              </span>
              <h2 className="font-headline text-[30px] md:text-[42px] leading-[1.15] tracking-[-0.015em] text-on-surface">
                Beyond Interiors.
                <br />
                <em className="italic font-normal">We Create Experiences.</em>
              </h2>
              <p className="font-body text-[17px] leading-relaxed text-on-surface-variant">
                ATELIER NOIR is an international interior design and architecture
                practice dedicated to quiet permanence. We shape private
                residences, cultural spaces, and boutique hospitality
                destinations where light, proportion, and natural materiality
                speak in unison.
              </p>
              <div className="grid grid-cols-3 gap-4 border-y border-outline py-6">
                <div>
                  <span className="font-display text-[32px] text-on-surface block tabular-nums">
                    14+
                  </span>
                  <span className="font-label text-[11px] tracking-[0.16em] uppercase text-on-surface-variant">
                    Years
                  </span>
                </div>
                <div>
                  <span className="font-display text-[32px] text-on-surface block tabular-nums">
                    85
                  </span>
                  <span className="font-label text-[11px] tracking-[0.16em] uppercase text-on-surface-variant">
                    Projects
                  </span>
                </div>
                <div>
                  <span className="font-display text-[32px] text-on-surface block tabular-nums">
                    12
                  </span>
                  <span className="font-label text-[11px] tracking-[0.16em] uppercase text-on-surface-variant">
                    Countries
                  </span>
                </div>
              </div>
              <div className="pt-1">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 text-on-surface border-b border-on-surface pb-1 font-label text-xs font-medium uppercase tracking-widest transition-colors duration-250 hover:text-accent-dark hover:border-accent-dark"
                >
                  <span>Discover Our Philosophy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Expertise */}
      <section className="py-16 md:py-32 bg-surface-secondary">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16 pb-8 border-b border-outline-subtle">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
                OUR EXPERTISE
              </span>
              <h2 className="font-headline text-[30px] md:text-[42px] leading-[1.15] text-on-surface">
                Spaces Designed Around You.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/services/"
                className="inline-flex items-center gap-2 text-on-surface border-b border-on-surface pb-1 font-label text-xs font-medium uppercase tracking-widest transition-colors duration-250 hover:text-accent-dark hover:border-accent-dark"
              >
                <span>View All Disciplines</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-16">
            {/* 01 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 overflow-hidden">
                <Image
                  src="/images/an-25.webp"
                  alt="Italian-inspired luxury residential dining and living room"
                  width={1200}
                  height={900}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-600 ease-out hover:scale-[1.02]"
                />
              </div>
              <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-4">
                <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark tabular-nums">
                  01 — DISCIPLINE
                </span>
                <h3 className="font-headline text-[32px] leading-[1.18] text-on-surface">
                  Residential Interiors
                </h3>
                <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                  Bespoke private residences, penthouses, and country estates
                  crafted with natural stone, custom millwork, and serene
                  spatial flow.
                </p>
                <div className="pt-2">
                  <Link
                    href="/service-details/"
                    className="inline-flex items-center gap-2 text-on-surface border-b border-on-surface pb-1 font-label text-[11px] font-medium uppercase tracking-widest hover:text-accent-dark hover:border-accent-dark transition-colors"
                  >
                    <span>Explore Residential</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* 02 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 flex flex-col gap-4 order-2 lg:order-1">
                <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark tabular-nums">
                  02 — DISCIPLINE
                </span>
                <h3 className="font-headline text-[32px] leading-[1.18] text-on-surface">
                  Commercial Interiors
                </h3>
                <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                  Boutique hotels, flagship galleries, and private member clubs
                  where brand identity is expressed through tactile
                  architecture.
                </p>
                <div className="pt-2">
                  <Link
                    href="/service-details/"
                    className="inline-flex items-center gap-2 text-on-surface border-b border-on-surface pb-1 font-label text-[11px] font-medium uppercase tracking-widest hover:text-accent-dark hover:border-accent-dark transition-colors"
                  >
                    <span>Explore Commercial</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 lg:col-start-6 overflow-hidden order-1 lg:order-2">
                <Image
                  src="/images/an-26.webp"
                  alt="Contemporary boutique hotel lobby with travertine reception"
                  width={1200}
                  height={900}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-600 ease-out hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* 03 & 04 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-outline-subtle">
              <div className="flex flex-col gap-6">
                <div className="overflow-hidden">
                  <Image
                    src="/images/an-27.webp"
                    alt="Contemporary minimalist villa architecture with reflecting pool"
                    width={800}
                    height={600}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-600 ease-out hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark tabular-nums">
                    03 — DISCIPLINE
                  </span>
                  <h3 className="font-headline text-[32px] leading-[1.18] text-on-surface">
                    Architectural Design
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                    Ground-up spatial planning, structural restorations, and
                    seamless indoor-outdoor pavilions shaped by daylight and
                    site topography.
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/service-details/"
                      className="inline-flex items-center gap-2 text-on-surface border-b border-on-surface pb-1 font-label text-[11px] font-medium uppercase tracking-widest hover:text-accent-dark hover:border-accent-dark transition-colors"
                    >
                      <span>Explore Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6 md:mt-12">
                <div className="overflow-hidden">
                  <Image
                    src="/images/an-28.webp"
                    alt="Curated luxury interior styling vignette on travertine console"
                    width={800}
                    height={600}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-600 ease-out hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark tabular-nums">
                    04 — DISCIPLINE
                  </span>
                  <h3 className="font-headline text-[32px] leading-[1.18] text-on-surface">
                    Bespoke Styling
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                    Collectible furniture curation, commissioned artworks,
                    custom textiles, and final tactile layering that bring
                    warmth and soul to a room.
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/service-details/"
                      className="inline-flex items-center gap-2 text-on-surface border-b border-on-surface pb-1 font-label text-[11px] font-medium uppercase tracking-widest hover:text-accent-dark hover:border-accent-dark transition-colors"
                    >
                      <span>Explore Styling</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Featured Projects */}
      <section className="py-16 md:py-32 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
                SELECTED WORKS
              </span>
              <h2 className="font-headline text-[30px] md:text-[42px] leading-[1.15] text-on-surface">
                A Selection of Our Finest Work.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/projects/"
                className="inline-flex items-center gap-2 text-on-surface border-b border-on-surface pb-1 font-label text-xs font-medium uppercase tracking-widest hover:text-accent-dark hover:border-accent-dark transition-colors"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Project 1 */}
            <article className="lg:col-span-7 flex flex-col gap-4 group">
              <Link href="/project-details/" className="block overflow-hidden">
                <Image
                  src="/images/an-49.webp"
                  alt="Villa Bellagio lakeside living room in Lake Como"
                  width={1200}
                  height={750}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-wrap items-baseline justify-between gap-4 pt-1 border-b border-outline pb-4">
                <div>
                  <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark block mb-1">
                    RESIDENTIAL INTERIORS · LAKE COMO, ITALY
                  </span>
                  <h3 className="font-headline text-[32px] text-on-surface">
                    Villa Bellagio
                  </h3>
                </div>
                <Link
                  href="/project-details/"
                  className="inline-flex items-center gap-1.5 font-label text-[11px] font-medium uppercase tracking-[0.16em] text-on-surface hover:text-accent-dark transition-colors"
                >
                  <span>Explore Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>

            {/* Project 2 */}
            <article className="lg:col-span-5 flex flex-col gap-4 group">
              <Link href="/project-details/" className="block overflow-hidden">
                <Image
                  src="/images/an-50.webp"
                  alt="Restored historic Milanese residence in Brera"
                  width={800}
                  height={1067}
                  className="w-full aspect-[3/4] object-cover transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-wrap items-baseline justify-between gap-4 pt-1 border-b border-outline pb-4">
                <div>
                  <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark block mb-1">
                    ARCHITECTURAL RESTORATION · MILAN, ITALY
                  </span>
                  <h3 className="font-headline text-[32px] text-on-surface">
                    Palazzo Brera
                  </h3>
                </div>
                <Link
                  href="/project-details/"
                  className="inline-flex items-center gap-1.5 font-label text-[11px] font-medium uppercase tracking-[0.16em] text-on-surface hover:text-accent-dark transition-colors"
                >
                  <span>Explore Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>

            {/* Project 3 */}
            <article className="lg:col-span-5 flex flex-col gap-4 group">
              <Link href="/project-details/" className="block overflow-hidden">
                <Image
                  src="/images/an-51.webp"
                  alt="Kyoto Cedar Pavilion minimalist residence"
                  width={800}
                  height={600}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-wrap items-baseline justify-between gap-4 pt-1 border-b border-outline pb-4">
                <div>
                  <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark block mb-1">
                    ARCHITECTURE · KYOTO, JAPAN
                  </span>
                  <h3 className="font-headline text-[32px] text-on-surface">
                    Cedar &amp; Stone Pavilion
                  </h3>
                </div>
                <Link
                  href="/project-details/"
                  className="inline-flex items-center gap-1.5 font-label text-[11px] font-medium uppercase tracking-[0.16em] text-on-surface hover:text-accent-dark transition-colors"
                >
                  <span>Explore Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>

            {/* Project 4 */}
            <article className="lg:col-span-7 flex flex-col gap-4 group">
              <Link href="/project-details/" className="block overflow-hidden">
                <Image
                  src="/images/an-52.webp"
                  alt="Mayfair Flagship Atelier gallery space in London"
                  width={1200}
                  height={750}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-600 ease-out group-hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-wrap items-baseline justify-between gap-4 pt-1 border-b border-outline pb-4">
                <div>
                  <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark block mb-1">
                    COMMERCIAL INTERIORS · LONDON, UK
                  </span>
                  <h3 className="font-headline text-[32px] text-on-surface">
                    Mayfair Flagship Gallery
                  </h3>
                </div>
                <Link
                  href="/project-details/"
                  className="inline-flex items-center gap-1.5 font-label text-[11px] font-medium uppercase tracking-[0.16em] text-on-surface hover:text-accent-dark transition-colors"
                >
                  <span>Explore Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 5: Design Philosophy */}
      <section className="relative py-24 md:py-32 bg-surface-dark text-on-surface-dark overflow-hidden">
        <Image
          src="/images/an-21.webp"
          alt=""
          width={1200}
          height={800}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-surface-dark/70" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-on-surface-dark">
                DESIGN PHILOSOPHY
              </span>
              <h2 className="font-display text-[32px] md:text-[54px] leading-[1.1] tracking-[-0.015em] font-normal text-on-surface-dark">
                Beauty Lives in the Details.
              </h2>
              <p className="font-body text-[17px] leading-relaxed text-on-surface-dark">
                We believe architecture is felt before it is analyzed—in the
                cool weight of honed travertine, the quiet grain of smoked oak,
                and the way afternoon light moves across a plaster wall.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 flex flex-col border-t border-warm-beige/30">
              <div className="py-8 border-b border-warm-beige/30 flex flex-col gap-2">
                <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-dark">
                  01 · PRINCIPLE
                </span>
                <h3 className="font-headline text-[32px] text-on-surface-dark">
                  Thoughtful Simplicity
                </h3>
                <p className="font-body text-[15px] leading-relaxed text-on-surface-dark">
                  Removing visual noise so proportion, sightlines, and
                  architectural clarity take center stage.
                </p>
              </div>
              <div className="py-8 border-b border-warm-beige/30 flex flex-col gap-2">
                <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-dark">
                  02 · PRINCIPLE
                </span>
                <h3 className="font-headline text-[32px] text-on-surface-dark">
                  Natural Materiality
                </h3>
                <p className="font-body text-[15px] leading-relaxed text-on-surface-dark">
                  Honest stone, kiln-dried timber, unlacquered bronze, and raw
                  textiles that patina gracefully with time.
                </p>
              </div>
              <div className="py-8 border-b border-warm-beige/30 flex flex-col gap-2">
                <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-dark">
                  03 · PRINCIPLE
                </span>
                <h3 className="font-headline text-[32px] text-on-surface-dark">
                  Timeless Elegance
                </h3>
                <p className="font-body text-[15px] leading-relaxed text-on-surface-dark">
                  Designing beyond seasonal trends to create calm, culturally
                  rooted environments built to last decades.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Our Process */}
      <section className="py-16 md:py-32 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="flex flex-col gap-4 mb-16">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              OUR PROCESS
            </span>
            <h2 className="font-headline text-[30px] md:text-[42px] leading-[1.15] text-on-surface">
              From First Sketch to Final Detail.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-outline pt-8">
            <div className="flex flex-col gap-4">
              <span className="font-display text-[32px] text-accent-dark tabular-nums">
                01
              </span>
              <h3 className="font-headline text-2xl font-medium text-on-surface">
                Discover
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                Site immersion, architectural brief, lifestyle study, and
                feasibility planning.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-display text-[32px] text-accent-dark tabular-nums">
                02
              </span>
              <h3 className="font-headline text-2xl font-medium text-on-surface">
                Concept
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                Spatial narrative, architectural massing, and tactile material
                palette curation.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-display text-[32px] text-accent-dark tabular-nums">
                03
              </span>
              <h3 className="font-headline text-2xl font-medium text-on-surface">
                Design
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                Technical drawings, custom millwork detailing, lighting, and
                artisan procurement.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-display text-[32px] text-accent-dark tabular-nums">
                04
              </span>
              <h3 className="font-headline text-2xl font-medium text-on-surface">
                Deliver
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                Site supervision, installation choreography, and final bespoke
                styling handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Testimonials */}
      <TestimonialsCarousel />

      {/* Section 8: Final CTA */}
      <section className="relative py-24 md:py-32 bg-surface-dark text-on-surface-dark overflow-hidden">
        <Image
          src="/images/an-24.webp"
          alt=""
          width={1600}
          height={1000}
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-surface-dark/75" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="border border-warm-beige/30 p-8 md:p-16 text-center flex flex-col items-center gap-6">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-on-surface-dark">
              PRIVATE COMMISSIONS
            </span>
            <h2 className="font-display text-[32px] md:text-[54px] leading-[1.1] font-normal text-on-surface-dark max-w-3xl">
              Let&apos;s Create Something{" "}
              <em className="italic font-normal">Beautiful</em> Together.
            </h2>
            <p className="font-body text-[17px] leading-relaxed text-on-surface-dark max-w-prose">
              We accept a limited number of residential and commercial
              commissions each year to ensure principal-led attention on every
              detail.
            </p>
            <div className="pt-2">
              <Link
                href="/contact/"
                className="inline-flex items-center justify-center bg-surface text-on-surface px-8 py-4 font-label text-xs font-medium uppercase tracking-widest transition-colors duration-250 hover:bg-warm-beige"
              >
                Book Your Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
