import type { Metadata } from "next";
import Link from "next/link";
import { PortfolioGallery } from "@/components/sections/portfolio-gallery";

export const metadata: Metadata = {
  title: "Portfolio & Selected Works",
  description:
    "A curated monograph of private residences, commercial galleries, and architectural pavilions across Europe and Asia by ATELIER NOIR.",
};

export default function ProjectsPage() {
  return (
    <>
      <PortfolioGallery />

      <section className="py-20 bg-surface-dark text-on-surface-dark text-center">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col items-center gap-6">
          <h2 className="font-display text-[32px] md:text-[54px] font-normal">
            Have a Space in Mind?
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
