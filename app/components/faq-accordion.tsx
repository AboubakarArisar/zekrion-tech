"use client";

import { useState } from "react";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className='space-y-4'>
      {items.map((item, index) => (
        <div key={index} className='interactive-card p-4'>
          <button
            onClick={() => toggleItem(index)}
            className='w-full text-left flex items-center justify-between'
          >
            <span className='font-medium'>{item.q}</span>
            <span className={`text-emerald-600 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}>
              ▼
            </span>
          </button>
          {openIndex === index && (
            <div className='mt-3 pt-3 border-t'>
              <p className='text-sm text-muted-foreground'>{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
