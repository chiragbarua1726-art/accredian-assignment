"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@/components/icons";

type FAQItem = {
  answer: string;
  category: string;
  question: string;
};

type FAQAccordionProps = {
  items: FAQItem[];
};

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <article
            key={item.question}
            className="rounded-[1.4rem] border border-white/14 bg-white/10 transition"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">{item.category}</p>
                <p className="mt-2 text-base font-semibold text-white sm:text-lg">{item.question}</p>
              </div>
              <span
                className={`rounded-full border border-white/14 bg-white/10 p-2 text-slate-100 transition ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <ChevronDownIcon className="h-4 w-4" />
              </span>
            </button>
            {isOpen ? (
              <div className="border-t border-white/14 px-5 py-4 text-sm leading-7 text-slate-100/85 sm:px-6">
                {item.answer}
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
