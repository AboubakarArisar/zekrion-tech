import Reveal from "../components/reveal";
import PageHero from "../components/page-hero";
import { ArrowRight } from "lucide-react";

export default function StudioPage() {
  const steps = [
    { step: "1", title: "Discovery Call", description: "We listen to your idea, understand your vision, and validate the concept with market research.", duration: "30 min", icon: "💡" },
    { step: "2", title: "Product Strategy", description: "Define product scope, user stories, and technical requirements. Create a roadmap for launch.", duration: "1 week", icon: "📋" },
    { step: "3", title: "Design & Prototype", description: "Create wireframes, user flows, and high-fidelity designs. Build interactive prototypes.", duration: "1 week", icon: "🎨" },
    { step: "4", title: "Development", description: "Build your product with a modern tech stack. Regular updates and testing throughout.", duration: "3 weeks", icon: "⚡" },
    { step: "5", title: "Launch & Scale", description: "Deploy to production, monitor performance, and provide ongoing support for growth.", duration: "Ongoing", icon: "🚀" },
  ];

  return (
    <main>
      <PageHero
        title="The"
        highlight="Studio"
        subtitle="From your idea to a live, revenue-generating product. Our proven process takes you from concept to launch in 5 weeks."
      />

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <Reveal key={s.step} delay={(i % 3) * 90}>
                <div className="interactive-card spotlight-card h-full p-6 group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-500/10 text-xl ring-1 ring-emerald-500/20 transition group-hover:scale-110">
                      {s.icon}
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-emerald-600">Step {s.step}</span>
                      <div className="text-xs text-muted-foreground">{s.duration}</div>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 text-center">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">
              Ready to turn your idea into <span className="gradient-text">reality</span>?
            </h2>
            <p className="text-muted-foreground mb-6">Book a free discovery call to get started.</p>
            <a
              href="/contact"
              className="shimmer-btn group inline-flex items-center gap-2 rounded-full bg-emerald-500 text-white px-7 py-3.5 text-sm font-semibold shadow-lg shadow-emerald-500/25 hover:bg-emerald-600 transition-transform hover:scale-[1.03]"
            >
              Book Discovery Call
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
