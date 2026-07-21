import Reveal from "../components/reveal";
import PageHero from "../components/page-hero";
import { ArrowRight } from "lucide-react";

export default function BlogPage() {
  const posts = [
    { title: "Shipping MVPs in Weeks", excerpt: "How we reduce scope and ship faster.", date: "Oct 2025" },
    { title: "Design Systems that Convert", excerpt: "Patterns for conversion-first design.", date: "Oct 2025" },
    { title: "AI Agents for Support", excerpt: "Automating tier-1 support with agents.", date: "Oct 2025" },
  ];

  return (
    <main>
      <PageHero
        title="The"
        highlight="Blog"
        subtitle="Ideas and lessons learned while shipping products."
      />

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 100}>
                <article className="interactive-card spotlight-card group flex h-full flex-col p-6">
                  <div className="text-xs font-medium text-emerald-600">{p.date}</div>
                  <h2 className="mt-2 text-lg font-semibold">{p.title}</h2>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
                  <a href="#" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700">
                    Read more
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
