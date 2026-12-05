"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All Projects", "Residential", "Commercial", "Architecture", "Styling"] as const;

const PROJECTS = [
  {
    title: "Villa Bellagio",
    category: "Residential",
    meta: "RESIDENTIAL · LAKE COMO, ITALY",
    image: "/images/an-49.webp",
    alt: "Villa Bellagio in Lake Como",
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    title: "Palazzo Brera",
    category: "Residential",
    meta: "RESIDENTIAL · MILAN, ITALY",
    image: "/images/an-50.webp",
    alt: "Palazzo Brera in Milan",
    span: "lg:col-span-5",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Cedar & Stone Pavilion",
    category: "Architecture",
    meta: "ARCHITECTURE · KYOTO, JAPAN",
    image: "/images/an-51.webp",
    alt: "Cedar and Stone Pavilion in Kyoto",
    span: "lg:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Mayfair Flagship Gallery",
    category: "Commercial",
    meta: "COMMERCIAL · LONDON, UK · 2024",
    image: "/images/an-52.webp",
    alt: "Mayfair Flagship Gallery in London",
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    title: "Saint-Germain Collector Suite",
    category: "Styling",
    meta: "STYLING · PARIS, FRANCE",
    image: "/images/an-28.webp",
    alt: "Saint-Germain Collector Residence in Paris",
    span: "lg:col-span-6",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Casa Alberti Boutique Hotel",
    category: "Commercial",
    meta: "COMMERCIAL · VENICE, ITALY",
    image: "/images/an-26.webp",
    alt: "Casa Alberti Boutique Hotel in Venice",
    span: "lg:col-span-6",
    aspect: "aspect-[4/3]",
  },
];

export function PortfolioGallery() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All Projects");

  const filtered =
    active === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active);

  return (
    <>
      <section className="pt-36 pb-14 bg-surface border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-6">
          <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
            ARCHIVE OF WORKS
          </span>
          <h1 className="font-display text-4xl md:text-[68px] leading-[1.08] tracking-[-0.02em] font-normal text-on-surface">
            Spaces That <em className="italic font-normal">Inspire.</em>
            <br />
            Projects That Endure.
          </h1>
          <p className="font-body text-[17px] leading-relaxed text-on-surface-variant max-w-2xl">
            A curated monograph of private residences, commercial galleries, and architectural pavilions across Europe and Asia.
          </p>

          <div className="flex flex-wrap gap-3 pt-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={cn(
                  "px-5 py-2.5 font-label text-[11px] font-medium tracking-[0.16em] uppercase border transition-colors duration-250",
                  active === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-transparent text-on-surface border-outline hover:border-on-surface"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {filtered.map((project) => (
              <article
                key={project.title}
                className={cn("flex flex-col gap-4 group", project.span)}
              >
                <Link href="/project-details/" className="block overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={1200}
                    height={800}
                    className={cn(
                      "w-full object-cover transition-transform duration-600 ease-out group-hover:scale-[1.02]",
                      project.aspect
                    )}
                  />
                </Link>
                <div className="flex flex-wrap items-baseline justify-between gap-4 pt-1 border-b border-outline pb-4">
                  <div>
                    <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark block mb-1">
                      {project.meta}
                    </span>
                    <h2 className="font-headline text-2xl md:text-[32px] font-normal text-on-surface">
                      {project.title}
                    </h2>
                  </div>
                  <Link
                    href="/project-details/"
                    className="inline-flex items-center gap-1.5 font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface hover:text-accent-dark transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <blockquote className="font-display text-3xl md:text-[40px] leading-[1.2] text-on-surface text-center max-w-3xl mx-auto my-20 py-12 border-y border-outline">
            &ldquo;True luxury is the quiet harmony between light, proportion, and natural stone.&rdquo;
          </blockquote>
        </div>
      </section>
    </>
  );
}
