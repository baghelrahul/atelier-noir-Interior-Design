import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy and data handling practices for ${site.name} architectural and interior design consultations.`,
};

export default function PrivacyPage() {
  return (
    <section className="pt-36 pb-24 bg-surface text-on-surface">
      <div className="max-w-[900px] mx-auto px-4 md:px-8 flex flex-col gap-6">
        <span className="font-label text-xs font-medium tracking-[0.16em] uppercase text-accent-dark">
          LEGAL · PRIVACY POLICY
        </span>
        <h1 className="font-display text-4xl md:text-5xl font-normal">
          Privacy Policy
        </h1>
        <p className="font-body text-sm text-on-surface-variant">
          Last updated: December 2026
        </p>
        <div className="border-t border-outline pt-6 flex flex-col gap-4 font-body text-[15px] leading-relaxed text-on-surface-variant">
          <p>
            {site.name} respects your privacy and handles all personal and project
            information shared through our consultation forms with strict
            confidentiality.
          </p>
          <h2 className="font-display text-2xl text-on-surface pt-2">
            Information We Collect
          </h2>
          <p>
            When you submit an inquiry or subscribe to our quarterly dispatch, we
            collect only the contact details and project brief information you
            voluntarily provide.
          </p>
          <h2 className="font-display text-2xl text-on-surface pt-2">
            How We Use Your Information
          </h2>
          <p>
            Your information is used solely to respond to your architectural or
            interior design inquiry, schedule private consultations, or deliver
            requested studio dispatches. We never sell or rent your data to
            third parties.
          </p>
          <h2 className="font-display text-2xl text-on-surface pt-2">
            Contact Us
          </h2>
          <p>
            For any privacy-related requests, please contact our Milan studio at{" "}
            <a href={`mailto:${site.email}`} className="text-on-surface underline">
              {site.email}
            </a>{" "}
            or call {site.phone}.
          </p>
        </div>
      </div>
    </section>
  );
}
