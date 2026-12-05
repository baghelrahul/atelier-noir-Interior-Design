"use client";

import { useState } from "react";
import { submitForm } from "@/lib/forms";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const data = new FormData(e.currentTarget);
    const { ok } = await submitForm({
      form: "contact",
      fields: Object.fromEntries(data) as Record<string, string>,
    }).catch(() => ({ ok: false }));
    setStatus(ok ? "success" : "error");
  }

  if (status === "success") {
    return (
      <div className="p-8 md:p-10 border border-outline bg-surface-white flex flex-col gap-4">
        <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark">
          INQUIRY RECEIVED
        </span>
        <h2 className="font-display text-3xl text-on-surface">
          Thank You for Reaching Out.
        </h2>
        <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
          Our principals review every commission brief personally and will respond within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <div className="p-8 md:p-10 border border-outline bg-surface-white flex flex-col gap-6">
      <div className="flex items-baseline justify-between border-b border-outline pb-4">
        <h2 className="font-display text-3xl text-on-surface">
          Private Consultation Brief
        </h2>
        <span className="font-label text-[11px] font-medium tracking-[0.16em] uppercase text-accent-dark">
          CONFIDENTIAL
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-name" className="font-label text-[11px] tracking-[0.14em] uppercase text-on-surface-variant">
              Full Name *
            </Label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Elena Vance"
              className="bg-surface border-outline h-11 px-4 text-sm"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-email" className="font-label text-[11px] tracking-[0.14em] uppercase text-on-surface-variant">
              Email Address *
            </Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="elena@privateclient.com"
              className="bg-surface border-outline h-11 px-4 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-phone" className="font-label text-[11px] tracking-[0.14em] uppercase text-on-surface-variant">
              Phone Number
            </Label>
            <Input
              id="contact-phone"
              name="phone"
              type="tel"
              placeholder="+39 02 0000 0000"
              className="bg-surface border-outline h-11 px-4 text-sm"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-type" className="font-label text-[11px] tracking-[0.14em] uppercase text-on-surface-variant">
              Project Type
            </Label>
            <select
              id="contact-type"
              name="project_type"
              defaultValue="Luxury Residential Interiors"
              className="bg-surface border border-outline h-11 px-4 text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-ring"
            >
              <option>Luxury Residential Interiors</option>
              <option>Commercial &amp; Hospitality</option>
              <option>Architectural Planning &amp; Design</option>
              <option>Bespoke Styling &amp; Curation</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-location" className="font-label text-[11px] tracking-[0.14em] uppercase text-on-surface-variant">
              Property Location
            </Label>
            <Input
              id="contact-location"
              name="location"
              type="text"
              placeholder="Lake Como, Italy"
              className="bg-surface border-outline h-11 px-4 text-sm"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-budget" className="font-label text-[11px] tracking-[0.14em] uppercase text-on-surface-variant">
              Estimated Budget
            </Label>
            <select
              id="contact-budget"
              name="budget"
              defaultValue="$500k – $1.5M"
              className="bg-surface border border-outline h-11 px-4 text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-ring"
            >
              <option>$250k – $500k</option>
              <option>$500k – $1.5M</option>
              <option>$1.5M – $3M+</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-message" className="font-label text-[11px] tracking-[0.14em] uppercase text-on-surface-variant">
            Project Description *
          </Label>
          <Textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            placeholder="Tell us about your property, timeline, and architectural aspirations..."
            className="bg-surface border-outline p-4 text-sm"
          />
        </div>

        {status === "error" && (
          <p className="font-body text-xs text-destructive">
            Something went wrong — please email us directly at{" "}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
            .
          </p>
        )}

        <Button
          type="submit"
          disabled={status === "submitting"}
          className="h-auto w-fit bg-primary text-primary-foreground px-8 py-4 text-xs font-medium uppercase tracking-widest hover:bg-accent-dark"
        >
          {status === "submitting" ? "Sending..." : "Send Inquiry"}
        </Button>
      </form>
    </div>
  );
}
