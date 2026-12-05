import Link from "next/link";
import { site } from "@/lib/site";
import { NewsletterForm } from "@/components/layout/newsletter-form";

export function Footer() {
  return (
    <footer className="bg-surface-dark text-on-surface-dark border-t border-warm-beige/20">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-16 border-b border-warm-beige/20">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="font-display text-2xl tracking-widest uppercase">
              {site.name}
            </span>
            <p className="font-body text-[15px] leading-relaxed text-on-surface-dark-muted max-w-sm">
              {site.tagline} An international interior design and architecture
              studio crafting timeless residential and commercial environments.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-2">
            <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-dark-muted mb-1">
              Navigation
            </span>
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-[13px] text-on-surface-dark hover:text-warm-beige transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2">
            <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-dark-muted mb-1">
              Disciplines
            </span>
            {site.disciplines.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-body text-[13px] text-on-surface-dark hover:text-warm-beige transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-dark-muted">
              Journal &amp; Studio
            </span>
            <p className="font-body text-[13px] leading-relaxed text-on-surface-dark-muted">
              {site.address.street}, {site.address.city} · Mayfair, {site.londonAddress.city}
              <br />
              {site.email} · {site.phone}
            </p>
            <NewsletterForm inputId="footer-email" formName="newsletter" variant="dark" />
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[13px] text-on-surface-dark-muted">
            © {new Date().getFullYear()} {site.name}. All rights reserved. ·{" "}
            <Link href="/privacy/" className="hover:text-on-surface-dark underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-dark-muted hover:text-on-surface-dark transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-dark-muted hover:text-on-surface-dark transition-colors"
            >
              Pinterest
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-on-surface-dark-muted hover:text-on-surface-dark transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
