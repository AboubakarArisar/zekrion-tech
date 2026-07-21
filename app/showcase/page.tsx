import Reveal from "../components/reveal";
import PageHero from "../components/page-hero";
import { ArrowUpRight } from "lucide-react";

export default function ShowcasePage() {
  const projects = [
    { title: "Finance", category: "Web development" },
    { title: "Orizon", category: "Web development" },
    { title: "Fundo", category: "Web design" },
    { title: "Brawlhalla", category: "Applications" },
    { title: "DSM.", category: "Web design" },
    { title: "MetaSpark", category: "Web design" },
  ];

  return (
    <main>
      <PageHero
        title="Our"
        highlight="Showcase"
        subtitle="A selection of our recent work across web, design, and applications."
      />

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 90}>
                <a href="#" className="interactive-card spotlight-card group block h-full overflow-hidden p-3">
                  <div className="relative h-40 overflow-hidden rounded-lg bg-gradient-to-br from-emerald-400/25 via-cyan-400/15 to-emerald-500/25">
                    <div className="grid-bg absolute inset-0 opacity-70" />
                    <div className="absolute inset-0 grid place-items-center text-3xl font-semibold text-emerald-700/40 transition-transform duration-500 group-hover:scale-110">
                      {p.title}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between px-2 pb-1">
                    <div>
                      <div className="font-semibold">{p.title}</div>
                      <div className="text-xs text-muted-foreground">{p.category}</div>
                    </div>
                    <ArrowUpRight className="size-4 text-emerald-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
