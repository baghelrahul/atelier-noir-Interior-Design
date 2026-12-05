"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "What is the typical timeline for a full residential commission?",
    a: "Depending on architectural scope, bespoke residential projects typically span 8 to 18 months from initial concept study through final styling and handover.",
  },
  {
    q: "Do you manage international projects outside Milan and London?",
    a: "Yes. Our principals lead design direction globally while collaborating with vetted local architects of record and master artisans on site.",
  },
  {
    q: "Do you design bespoke furniture and custom millwork?",
    a: "Yes. Custom joinery, carved stone basins, and bespoke seating are central to our practice, alongside sourcing collectible pieces from European galleries.",
  },
];

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="border-t border-outline">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="border-b border-outline">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full py-5 flex items-center justify-between gap-4 text-left"
            >
              <span className="font-display text-xl md:text-2xl text-on-surface">
                {item.q}
              </span>
              <span className="shrink-0 text-on-surface-variant">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <p className="pb-6 font-body text-[15px] leading-relaxed text-on-surface-variant pr-8">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
