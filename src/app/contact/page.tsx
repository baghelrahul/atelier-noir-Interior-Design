import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact & New Commissions",
  description:
    "Schedule a private architectural or interior design consultation with ATELIER NOIR in Milan or London.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-36 pb-14 bg-surface border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-5">
          <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
            NEW COMMISSIONS
          </span>
          <h1 className="font-display text-4xl md:text-[68px] leading-[1.08] tracking-[-0.02em] font-normal text-on-surface">
            Let&apos;s Begin <em className="italic font-normal">Something</em> Beautiful.
          </h1>
          <p className="font-body text-[17px] leading-relaxed text-on-surface-variant max-w-2xl">
            Share the details of your upcoming residence, hospitality
            destination, or architectural restoration. Our principals review
            every inquiry personally within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 flex flex-col">
            <div className="pb-6 border-b border-outline flex flex-col gap-2">
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark">
                DIRECT INQUIRIES
              </span>
              <p className="font-body text-[15px] text-on-surface">
                <a href={`mailto:${site.email}`} className="hover:underline">
                  {site.email}
                </a>
                <br />
                {site.phone}
              </p>
            </div>
            <div className="py-6 border-b border-outline flex flex-col gap-2">
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark">
                MILAN ATELIER
              </span>
              <p className="font-body text-[15px] text-on-surface leading-relaxed">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city} {site.address.region}, Italy
              </p>
            </div>
            <div className="py-6 border-b border-outline flex flex-col gap-2">
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark">
                LONDON STUDIO
              </span>
              <p className="font-body text-[15px] text-on-surface leading-relaxed">
                {site.londonAddress.street}
                <br />
                {site.londonAddress.city} {site.londonAddress.postalCode}, United Kingdom
              </p>
            </div>
            <div className="pt-6 flex flex-col gap-2">
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark">
                FOLLOW
              </span>
              <p className="font-body text-[15px] text-on-surface">
                Instagram · Pinterest · LinkedIn
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface-secondary">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-xs font-medium tracking-[0.13em] uppercase text-accent-dark">
              BY APPOINTMENT
            </span>
            <h2 className="font-headline text-[30px] md:text-[42px] leading-[1.15] text-on-surface">
              Visit Our Milan Material Library
            </h2>
            <p className="font-body text-[17px] leading-relaxed text-on-surface-variant">
              Private consultations are hosted in our Brera courtyard studio,
              where clients explore rare stone slabs, bespoke joinery mockups,
              and European textiles firsthand.
            </p>
            <div className="pt-2">
              <span className="font-label text-[11px] tracking-[0.16em] uppercase text-accent-dark block mb-1">
                COORDINATES
              </span>
              <p className="font-body text-sm text-on-surface">
                45.4722° N, 9.1879° E · Via Solferino 18, Milan
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Image
              src="/images/an-56.webp"
              alt="ATELIER NOIR Milan consultation room with travertine table"
              width={1200}
              height={900}
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
