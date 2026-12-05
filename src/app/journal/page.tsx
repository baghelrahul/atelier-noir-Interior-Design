import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { NewsletterForm } from "@/components/layout/newsletter-form";

export const metadata: Metadata = {
  title: "Journal & Monograph",
  description:
    "Essays, material studies, and architectural perspectives on daylight, natural stone, and timeless interiors from ATELIER NOIR.",
};

const ARTICLES = [
  {
    img: "/images/an-54.webp",
    alt: "Walnut joinery and travertine stone samples",
    meta: "MATERIALS · OCTOBER 29, 2026",
    title: "Why Unsealed Travertine Ages Better Than Polished Marble",
    excerpt:
      "A tactile study of Roman quarries, open-pore finishes, and the quiet beauty of natural patina.",
  },
  {
    img: "/images/an-55.webp",
    alt: "Sculptural walnut lounge chair",
    meta: "INTERIOR DESIGN · OCTOBER 12, 2026",
    title: "Collecting With Restraint: Curating Collectible Seating",
    excerpt:
      "Balancing gallery-grade sculptural silhouettes with everyday comfort in contemporary living rooms.",
  },
  {
    img: "/images/an-51.webp",
    alt: "Kyoto Cedar Pavilion architecture",
    meta: "INSPIRATION · SEPTEMBER 24, 2026",
    title: "Lessons From Kyoto: Thresholds, Shadow & Silence",
    excerpt:
      "Field notes from our cedar-and-stone pavilion commission on spatial compression and release.",
  },
];

export default function JournalPage() {
  return (
    <>
      <section className="pt-36 pb-10 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-6">
          <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
            THE MONOGRAPH
          </span>
          <h1 className="font-display text-4xl md:text-[68px] leading-[1.08] tracking-[-0.02em] font-normal text-on-surface">
            Ideas, <em className="italic font-normal">Inspiration</em> &amp; Perspectives.
          </h1>
          <div className="flex flex-wrap gap-6 pt-6 border-t border-outline">
            {["All", "Interior Design", "Architecture", "Materials", "Lifestyle", "Inspiration"].map(
              (cat, idx) => (
                <span
                  key={cat}
                  className={
                    idx === 0
                      ? "font-label text-xs tracking-[0.13em] uppercase text-on-surface border-b border-on-surface pb-1"
                      : "font-label text-xs tracking-[0.13em] uppercase text-on-surface-variant"
                  }
                >
                  {cat}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      <section className="py-14 bg-surface border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <Image
              src="/images/an-53.webp"
              alt="Sunlit minimalist architectural corridor in travertine and plaster"
              width={1200}
              height={900}
              priority
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark">
              FEATURED ESSAY · 6 MIN READ · BY SOFIA VALENTI
            </span>
            <h2 className="font-display text-3xl md:text-[42px] leading-[1.15] text-on-surface">
              The Poetics of <em className="italic font-normal">Daylight</em> in
              Monolithic Stone Interiors
            </h2>
            <p className="font-body text-[16px] leading-relaxed text-on-surface-variant">
              How solar orientation, deep window reveals, and mineral limewash
              walls transform quiet residential rooms into living sundials
              across the seasons.
            </p>
            <div className="pt-2">
              <Link
                href="/project-details/"
                className="inline-flex items-center gap-2 text-on-surface border-b border-on-surface pb-1 font-label text-xs font-medium uppercase tracking-widest hover:text-accent-dark hover:border-accent-dark transition-colors"
              >
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          {ARTICLES.map((a) => (
            <article key={a.title} className="flex flex-col gap-3">
              <Image
                src={a.img}
                alt={a.alt}
                width={800}
                height={600}
                className="w-full aspect-[4/3] object-cover mb-2"
              />
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark">
                {a.meta}
              </span>
              <h3 className="font-display text-2xl md:text-[28px] leading-[1.2] text-on-surface">
                {a.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                {a.excerpt}
              </p>
              <Link
                href="/project-details/"
                className="inline-flex items-center gap-2 text-on-surface border-b border-on-surface pb-1 w-fit mt-2 font-label text-[11px] font-medium uppercase tracking-widest hover:text-accent-dark hover:border-accent-dark transition-colors"
              >
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 bg-surface-secondary">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col items-center text-center gap-5">
          <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
            QUARTERLY DISPATCH
          </span>
          <h2 className="font-display text-3xl md:text-[42px] text-on-surface max-w-xl">
            Receive Essays, Material Studies &amp; New Works.
          </h2>
          <div className="w-full max-w-md mt-2">
            <NewsletterForm
              inputId="journal-subscribe"
              formName="journal-dispatch"
              variant="light"
              buttonLabel="Subscribe"
              placeholder="Enter your email address"
            />
          </div>
        </div>
      </section>
    </>
  );
}
