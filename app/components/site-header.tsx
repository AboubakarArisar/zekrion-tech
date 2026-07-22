"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/studio", label: "Studio" },
  { href: "/showcase", label: "Showcase" },
  { href: "/pricing", label: "Pricing" },
  { href: "/team", label: "Team" },
  { href: "/testimonials", label: "Testimonials" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur transition-all duration-300 ${
        scrolled
          ? "bg-background/80 shadow-sm supports-[backdrop-filter]:bg-background/60"
          : "bg-background/40 border-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a href="/" className="group flex items-center gap-2">
          <img
            src="https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434259/zekrion_logo_mluaaf.png"
            alt="Stackio lab"
            className="h-10 w-10 brand-float transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
          />
          <span className="text-base font-semibold tracking-tight brand-glow">
            <span className="gradient-text">Stackio</span> lab
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-muted-foreground">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative transition-colors hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-emerald-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="/contact"
          className="shimmer-btn inline-flex items-center rounded-full cursor-pointer bg-emerald-500 text-white px-4 py-2 text-sm font-semibold shadow-lg shadow-emerald-500/25 transition-transform hover:scale-[1.04] hover:bg-emerald-600"
        >
          Book a call
        </a>
      </div>
    </header>
  );
}
