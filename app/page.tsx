import {
  ArrowRight,
  Sparkles,
  Palette,
  Code2,
  Smartphone,
  Bot,
  Workflow,
  BrainCircuit,
  Boxes,
  Coins,
  FileCode2,
  Rocket,
  PenTool,
  Wrench,
} from "lucide-react";
import Reveal from "./components/reveal";
import Counter from "./components/counter";
import PricingCards from "./components/pricing-cards";
import { plans } from "./pricing/plans";

export default async function Home() {
  const data = {
    company: {
      email: "zekriontechnologies@gmail.com",
      phone: "+92 (317) 034-9471",
    },
    about:
      "We transform ideas into revenue-ready products. Built for non-technical founders by ex-FAANG teams.",
    achievements: [
      { label: "Projects Completed", value: "25+" },
      { label: "Satisfied Clients", value: "20+" },
      { label: "Projects in Queue", value: "5" },
      { label: "Years of Experience", value: "4+" },
    ],
    testimonials: [
      {
        name: "Founder, Bounce",
        quote: "They ship at startup speed without compromising quality.",
      },
      {
        name: "Alex Bloone",
        quote: "Loved the animations and speed of iteration.",
      },
    ],
    faqs: [
      {
        q: "How long does it take to build a product?",
        a: "Typically 4-5 weeks from kickoff to launch.",
      },
      {
        q: "Do you provide post-launch support?",
        a: "Yes, we include handoff and 14 days support.",
      },
      {
        q: "Can you help with investor decks?",
        a: "We craft simple, clear story-first decks.",
      },
    ],
  };

  const services = [
    { title: "Web design", desc: "The most modern and high-quality design made at a professional level.", Icon: Palette },
    { title: "Web development", desc: "High-quality development of sites at the professional level.", Icon: Code2 },
    { title: "Mobile apps", desc: "Professional development of applications for iOS and Android.", Icon: Smartphone },
    { title: "AI Agents", desc: "Intelligent AI agents and chatbots for automation, support, and process optimization.", Icon: Bot },
    { title: "Automation", desc: "Business process automation, workflow optimization, and systems integration.", Icon: Workflow },
    { title: "AI Solutions", desc: "Custom AI including machine learning, data analytics, and predictive modeling.", Icon: BrainCircuit },
    { title: "Blockchain Development", desc: "Smart contracts, DApps, DeFi solutions, and blockchain integration.", Icon: Boxes },
    { title: "Cryptocurrency Solutions", desc: "Crypto wallets, payment gateways, and digital asset management systems.", Icon: Coins },
    { title: "Smart Contracts", desc: "Development and auditing of secure, transparent on-chain transactions.", Icon: FileCode2 },
  ];

  const marquee = [
    "Next.js", "React", "TypeScript", "AI Agents", "Solidity", "Node.js",
    "Tailwind", "React Native", "Automation", "Web3", "Framer", "Postgres",
  ];

  const process = [
    { step: "Product Roadmap", Icon: Rocket, desc: "Scope, priorities, and a clear path to launch." },
    { step: "Design Prototype", Icon: PenTool, desc: "High-fidelity, conversion-focused screens." },
    { step: "Build & Test", Icon: Wrench, desc: "Fast, secure, scalable engineering." },
    { step: "Go Live", Icon: Rocket, desc: "Deploy, monitor, and launch support." },
  ];

  return (
    <div className="font-sans">
      {/* Hero ---------------------------------------------------------- */}
      <section className="relative overflow-hidden py-16 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="aurora relative overflow-hidden rounded-[2rem] border bg-secondary/40 p-10 md:p-20">
            <div className="grid-bg pointer-events-none absolute inset-0" />

            <div className="relative z-10 flex flex-col items-center text-center gap-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-700 dark:text-emerald-300 animate-fade-in backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Trusted by 40+ startups to build &amp; launch
              </span>

              <h1 className="text-4xl md:text-7xl font-semibold tracking-tight leading-[1.05] animate-fade-in">
                Turn Your Idea Into a{" "}
                <span className="gradient-text">Revenue-Ready Product</span>{" "}
                in 28 Days
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl animate-fade-in">
                {data.about}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 animate-pop">
                <a
                  href="/contact"
                  className="shimmer-btn group inline-flex items-center gap-2 rounded-full bg-emerald-500 text-white px-7 py-3.5 text-sm font-semibold shadow-lg shadow-emerald-500/25 hover:bg-emerald-600 transition-transform hover:scale-[1.03]"
                >
                  <Sparkles className="size-4" />
                  Launch my Product
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={`mailto:${data.company.email}`}
                  className="inline-flex items-center gap-2 rounded-full border bg-background/50 px-7 py-3.5 text-sm font-semibold backdrop-blur hover:border-emerald-500/50 transition"
                >
                  {data.company.email}
                </a>
              </div>
            </div>

            {/* Floating chips */}
            <div className="absolute top-6 left-8 hidden md:block">
              <div className="rounded-2xl bg-card/80 shadow-lg border px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300 animate-float backdrop-blur">
                🤖 AI Agents
              </div>
            </div>
            <div className="absolute bottom-6 right-8 hidden md:block">
              <div className="rounded-2xl bg-card/80 shadow-lg border px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300 animate-float-delayed backdrop-blur">
                🚀 Product in 5 weeks
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee tech strip ------------------------------------------- */}
      <section className="border-y bg-secondary/30 py-6 overflow-hidden">
        <div className="flex w-max marquee gap-4">
          {[...marquee, ...marquee].map((t, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* What we do --------------------------------------------------- */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              What we <span className="gradient-text">do</span>
            </h2>
            <p className="text-muted-foreground mt-3">
              Design, build, and ship. Websites, apps, AI, automation, and more.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 90}>
                <div className="interactive-card spotlight-card h-full p-6 group">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/20 transition group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white">
                    <s.Icon className="size-6" />
                  </div>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements ------------------------------------------------- */}
      <section className="py-16 md:py-24 border-t">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Our Achievements
            </h2>
            <p className="text-muted-foreground mt-3">Milestones we&apos;re proud of.</p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {data.achievements.map((a, i) => (
              <Reveal key={a.label} delay={i * 90}>
                <div className="interactive-card gradient-ring h-full p-6 text-center">
                  <div className="text-4xl md:text-5xl font-semibold gradient-text">
                    <Counter value={a.value} />
                  </div>
                  <div className="text-sm text-muted-foreground mt-2">{a.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process ------------------------------------------------------ */}
      <section className="py-16 md:py-24 border-t">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              From Idea to Revenue in <span className="gradient-text">5 weeks</span>
            </h2>
            <p className="text-muted-foreground mt-3">
              A proven four-step approach for shipping fast.
            </p>
          </Reveal>
          <div className="relative grid md:grid-cols-4 gap-6 mt-12">
            {/* connecting line */}
            <div className="pointer-events-none absolute left-0 right-0 top-11 hidden md:block h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 120}>
                <div className="interactive-card relative h-full p-6 text-center">
                  <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-card ring-2 ring-emerald-500/40 text-emerald-600">
                    <p.Icon className="size-6" />
                  </div>
                  <div className="text-xs font-medium text-emerald-600">
                    Step {i + 1}
                  </div>
                  <div className="mt-1 font-semibold">{p.step}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing ------------------------------------------------------ */}
      <section className="py-16 md:py-24 border-t">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Transparent <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-muted-foreground mt-3">
              Clear plans for different stages of your journey.
            </p>
          </Reveal>
          <div className="mt-12">
            <PricingCards plans={plans} />
          </div>
        </div>
      </section>

      {/* Testimonials ------------------------------------------------- */}
      <section className="py-16 md:py-24 border-t">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Testimonials
            </h2>
            <p className="text-muted-foreground mt-3">What our founders say.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {data.testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <div className="interactive-card spotlight-card h-full p-7">
                  <div className="text-4xl leading-none text-emerald-500/40">&ldquo;</div>
                  <p className="mt-2 text-base md:text-lg">{t.quote}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500/10 font-semibold text-emerald-600">
                      {t.name.charAt(0)}
                    </div>
                    <div className="text-sm font-medium">— {t.name}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ ---------------------------------------------------------- */}
      <section className="py-16 md:py-24 border-t">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Frequently asked questions
            </h2>
            <p className="text-muted-foreground mt-3">
              Answers to common questions about working with us.
            </p>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            {data.faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) * 90}>
                <details className="interactive-card p-5 group">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                    {f.q}
                    <span className="text-emerald-500 transition-transform duration-300 group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-3 border-t pt-3 text-sm text-muted-foreground">
                    {f.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA -------------------------------------------------- */}
      <section id="contact" className="py-20 md:py-28 border-t">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="aurora relative overflow-hidden rounded-[2rem] border bg-secondary/40 p-10 md:p-16 text-center">
              <div className="grid-bg pointer-events-none absolute inset-0" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
                  Ready to <span className="gradient-text">Launch</span>?
                </h2>
                <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
                  Book a free consultation and let&apos;s ship your product.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href="/contact"
                    className="shimmer-btn group inline-flex items-center gap-2 rounded-full bg-emerald-500 text-white px-7 py-3.5 text-sm font-semibold shadow-lg shadow-emerald-500/25 hover:bg-emerald-600 transition-transform hover:scale-[1.03]"
                  >
                    Start Your Project
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href={`tel:${data.company.phone}`}
                    className="inline-flex items-center gap-2 rounded-full border bg-background/50 px-7 py-3.5 text-sm font-semibold backdrop-blur hover:border-emerald-500/50 transition"
                  >
                    {data.company.phone}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
