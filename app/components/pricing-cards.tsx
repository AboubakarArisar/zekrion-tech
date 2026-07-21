"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./reveal";

export type Plan = {
  name: string;
  price: string;
  period?: string;
  tagline: string;
  popular?: boolean;
  features: string[];
  cta: string;
};

export default function PricingCards({ plans }: { plans: Plan[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className="grid md:grid-cols-3 gap-6 items-stretch"
      onMouseLeave={() => setHovered(null)}
    >
      {plans.map((p, i) => {
        const dimmed = hovered !== null && hovered !== i;
        return (
          <Reveal key={p.name} delay={i * 100} className="h-full">
            <div
              onMouseEnter={() => setHovered(i)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
              className={`interactive-card spotlight-card relative flex h-full flex-col p-7 transition-all duration-300 ${
                p.popular ? "gradient-ring ring-2 ring-emerald-500 shadow-xl shadow-emerald-500/10" : ""
              } ${
                dimmed ? "opacity-60 md:scale-[0.97]" : "opacity-100"
              } ${hovered === i ? "md:scale-[1.03] -translate-y-1" : ""} ${
                p.popular && hovered === null ? "md:-translate-y-3" : ""
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-0.5 text-xs font-medium text-white shadow-lg shadow-emerald-500/30">
                  Most Popular
                </span>
              )}

              <div className="font-semibold">{p.name}</div>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>

              <div className="mt-5 flex items-end gap-1">
                <span className="text-4xl font-semibold">{p.price}</span>
                {p.period && (
                  <span className="mb-1 text-sm text-muted-foreground">{p.period}</span>
                )}
              </div>

              <ul className="mt-6 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
                      <Check className="size-3" />
                    </span>
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`/contact?plan=${encodeURIComponent(p.name)}`}
                className={`shimmer-btn group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  p.popular
                    ? "bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/25"
                    : "border hover:border-emerald-500/50 hover:bg-emerald-500/5"
                }`}
              >
                {p.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
