"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/services";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        return (
          <div key={faq.question} className="rounded-2xl border border-slate-200 bg-white">
            <h3>
              <button type="button" id={`faq-tombol-${index}`} aria-expanded={open} aria-controls={`faq-isi-${index}`} onClick={() => setOpenIndex(open ? null : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold">
                {faq.question}
                <ChevronDown className={`h-5 w-5 shrink-0 text-brand transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
              </button>
            </h3>
            <div id={`faq-isi-${index}`} role="region" aria-labelledby={`faq-tombol-${index}`} hidden={!open} className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
