"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      '"ATELIER NOIR transformed our Lake Como residence into a sanctuary of calm light and natural stone. Every proportion feels effortless and deeply personal."',
    author: "Elena & Marco Bellini",
    project: "Private Residence · Villa Bellagio, Lake Como",
  },
  {
    quote:
      '"Their architectural discipline and tactile sensitivity gave our Mayfair flagship an understated authority that our collectors immediately feel."',
    author: "Julian Ashford",
    project: "Commercial Gallery · Mayfair, London",
  },
  {
    quote:
      '"From the first spatial sketch to the final placement of bespoke millwork, the studio delivered clarity, warmth, and extraordinary craft."',
    author: "Claire & Henrik Lindqvist",
    project: "Architectural Restoration · Palazzo Brera, Milan",
  },
];

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  return (
    <section className="py-16 md:py-32 bg-surface-secondary">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-3 flex flex-col gap-4">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              CLIENT PERSPECTIVES
            </span>
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="inline-flex items-center justify-center w-11 h-11 border border-outline-subtle text-on-surface hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors duration-250"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="inline-flex items-center justify-center w-11 h-11 border border-outline-subtle text-on-surface hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors duration-250"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-9">
            <blockquote className="font-display text-[28px] md:text-[42px] leading-[1.15] tracking-[-0.015em] text-on-surface mb-6">
              {current.quote}
            </blockquote>
            <div>
              <p className="font-label text-xs font-medium tracking-[0.13em] uppercase text-on-surface">
                {current.author}
              </p>
              <p className="font-body text-[13px] text-on-surface-variant mt-1">
                {current.project}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
