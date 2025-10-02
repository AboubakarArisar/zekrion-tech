import { ArrowRight } from "lucide-react";

export default async function Home() {
  // Mock data (you can replace later)
  const data = {
    company: {
      email: "zekriontechnologies@gmail.com",
      phone: "+92 (317) 034-9471",
    },
    about:
      "We transform ideas into revenue-ready products. Built for non-technical founders by ex-FAANG teams.",
    services: [
      {
        title: "Web design",
        description: "Beautiful, conversion-focused design.",
      },
      { title: "Web development", description: "Fast, secure, scalable apps." },
      {
        title: "Mobile apps",
        description: "iOS and Android with one codebase.",
      },
      { title: "AI Agents", description: "Automate support and operations." },
      { title: "Automation", description: "Integrate tools and workflows." },
      { title: "Branding", description: "Logo, identity and style systems." },
    ],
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
    team: [
      { name: "Zohaib Muhammad", role: "CEO & Founder" },
      { name: "Abou Bakar Arisar", role: "Tech Lead & Full stack Developer" },
      { name: "Aftab Ahmed", role: "Networking Head & External Affairs" },
      {
        name: "Muhammad Abdullah",
        role: "Tech Assistant & Digital Marketing Lead",
      },
    ],
    pricing: [
      {
        name: "Landing Revamp",
        price: "$1000+",
        features: [
          "Up to 10 design requests",
          "7 days delivery",
          "Unlimited revisions",
        ],
        cta: "Get Started",
      },
      {
        name: "Product Launchpad",
        price: "$4,500+",
        popular: true,
        features: [
          "Complete product in 5 weeks",
          "Full Stack Development",
          "Deployment & launch support",
        ],
        cta: "Start Your Product",
      },
      {
        name: "Custom Solutions",
        price: "$10,000+/mo",
        features: [
          "Branding & Framer",
          "Full Product Development",
          "Unlimited requests",
        ],
        cta: "Contact Us",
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

  return (
    <div className='font-sans'>
      {/* Hero */}
      <section className='relative overflow-hidden py-16 md:py-24'>
        <div className='mx-auto max-w-6xl px-6'>
          <div className='rounded-3xl border bg-secondary/40 p-10 md:p-16 relative'>
            {/* Gradient beams */}
            <div className='pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl' />
            <div className='pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl' />
            <div
              className='pointer-events-none absolute inset-0 rounded-3xl'
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, hsl(160 84% 39% / 0.18) 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className='relative z-10 flex flex-col items-center text-center gap-6'>
              <span className='inline-flex items-center gap-2 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 px-3 py-1 text-sm animate-fade-in'>
                <span className='inline-block h-2 w-2 rounded-full bg-emerald-500' />
                Trusted by 40+ startups to build & launch
              </span>
              <h1 className='text-4xl md:text-6xl font-semibold tracking-tight'>
                Turn Your Idea Into a Revenue-Ready Product in 28 Days
              </h1>
              <p className='text-lg md:text-xl text-muted-foreground max-w-2xl'>
                {data.about}
              </p>
              <div className='flex flex-col sm:flex-row gap-3'>
                <a
                  href='#contact'
                  className='inline-flex items-center gap-2 rounded-full bg-emerald-500 text-white px-6 py-3 text-sm font-semibold shadow-sm hover:bg-emerald-600 transition animate-pop'
                >
                  Launch my Product <ArrowRight className='size-4' />
                </a>
                <a
                  href={`mailto:${data.company.email}`}
                  className='inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold hover:bg-white'
                >
                  {data.company.email}
                </a>
              </div>
            </div>

            {/* Floating chips */}
            <div className='absolute top-4 left-6 hidden md:block'>
              <div className='rounded-2xl bg-white shadow-md border px-3 py-2 text-xs text-emerald-700 animate-float'>
                AI Agents
              </div>
            </div>
            <div className='absolute bottom-4 right-6 hidden md:block'>
              <div className='rounded-2xl bg-white shadow-md border px-3 py-2 text-xs text-emerald-700 animate-float-delayed'>
                Product in 5 weeks
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className='py-14 md:py-20'>
        <div className='mx-auto max-w-6xl px-6'>
          <h2 className='text-2xl md:text-3xl font-semibold text-center'>
            What we do?
          </h2>
          <p className='text-muted-foreground mt-2 text-center'>
            Design, build, and ship. Websites, apps, AI, automation, and more.
          </p>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8'>
            {[
              {
                title: "Web design",
                desc: "The most modern and high-quality design made at a professional level.",
              },
              {
                title: "Web development",
                desc: "High-quality development of sites at the professional level.",
              },
              {
                title: "Mobile apps",
                desc: "Professional development of applications for iOS and Android.",
              },

              {
                title: "AI Agents",
                desc: "Intelligent AI agents and chatbots for automation, customer service, and process optimization.",
              },
              {
                title: "Automation",
                desc: "Business process automation, workflow optimization, and intelligent systems integration.",
              },
              {
                title: "AI Solutions",
                desc: "Custom AI solutions including machine learning, data analytics, and predictive modeling.",
              },
              {
                title: "Blockchain Development",
                desc: "Smart contracts, DApps, DeFi solutions, and blockchain integration for modern businesses.",
              },
              {
                title: "Cryptocurrency Solutions",
                desc: "Cryptocurrency wallets, payment gateways, and digital asset management systems.",
              },
              {
                title: "Smart Contracts",
                desc: "Development and auditing of smart contracts for secure, transparent business transactions.",
              },
            ].map((s, i) => (
              <div key={i} className='interactive-card p-6 group'>
                <div className='h-10 w-10 rounded-lg bg-emerald-100 text-emerald-900 grid place-items-center text-xs font-semibold mb-3'>
                  {i + 1}
                </div>
                <h3 className='font-medium'>{s.title}</h3>
                <p className='text-sm text-muted-foreground mt-2'>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className='py-14 md:py-20 border-top'>
        <div className='mx-auto max-w-6xl px-6'>
          <h2 className='text-2xl md:text-3xl font-semibold text-center'>
            Our Achievement
          </h2>
          <p className='text-muted-foreground mt-2 text-center'>
            Milestones we're proud of.
          </p>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-6 mt-8'>
            {data.achievements.map((a, i) => (
              <div key={i} className='interactive-card p-6 text-center'>
                <div className='text-3xl font-semibold'>{a.value}</div>
                <div className='text-sm text-muted-foreground mt-1'>
                  {a.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className='py-14 md:py-20 border-t'>
        <div className='mx-auto max-w-6xl px-6'>
          <h2 className='text-2xl md:text-3xl font-semibold text-center'>
            From Idea to Revenue in 5 weeks
          </h2>
          <p className='text-muted-foreground mt-2 text-center'>
            A proven four-step approach for shipping fast.
          </p>
          <div className='grid md:grid-cols-4 gap-6 mt-8'>
            {["Product Roadmap", "Design Prototype", "Build & Test", "Go Live"].map(
              (step, i) => (
                <div key={step} className='relative rounded-xl border p-6'>
                  <div className='text-sm text-muted-foreground'>
                    Step {i + 1}
                  </div>
                  <div className='mt-2 font-medium'>{step}</div>
                  {i < 3 && (
                    <div className='hidden md:block absolute right-[-10px] top-1/2 h-[2px] w-5 bg-emerald-500 animate-pulse' />
                  )}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className='py-14 md:py-20 border-t'>
        <div className='mx-auto max-w-6xl px-6'>
          <h2 className='text-2xl md:text-3xl font-semibold text-center'>
            Transparent Pricing
          </h2>
          <p className='text-muted-foreground mt-2 text-center'>
            Clear plans for different stages of your journey.
          </p>
          <div className='grid md:grid-cols-3 gap-6 mt-8'>
            {data.pricing.map((p) => (
              <div
                key={p.name}
                className={`interactive-card p-6 ${
                  p.popular ? "ring-2 ring-emerald-500" : ""
                }`}
              >
                <div className='flex items-center justify-between'>
                  <div className='font-medium'>{p.name}</div>
                  {p.popular && (
                    <span className='text-xs bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-full px-2 py-0.5'>
                      Most Popular
                    </span>
                  )}
                </div>
                <div className='text-3xl font-semibold mt-4'>{p.price}</div>
                <ul className='text-sm text-muted-foreground mt-4 space-y-2'>
                  {p.features.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
                <a
                  href='#contact'
                  className='mt-6 inline-flex items-center rounded-full bg-emerald-500 text-white px-4 py-2 text-sm font-medium hover:bg-emerald-600 transition'
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className='py-14 md:py-20 border-t'>
        <div className='mx-auto max-w-6xl px-6'>
          <h2 className='text-2xl md:py-3xl font-semibold text-center'>
            Testimonials
          </h2>
          <p className='text-muted-foreground mt-2 text-center'>
            What our founders say.
          </p>
          <div className='grid md:grid-cols-2 gap-6 mt-8'>
            {data.testimonials.map((t, i) => (
              <div key={i} className='interactive-card p-6'>
                <p className='text-sm md:text-base'>"{t.quote}"</p>
                <div className='text-sm text-muted-foreground mt-4'>
                  — {t.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 md:py-20 border-t">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-center">
            Frequently asked questions
          </h2>
          <p className="text-muted-foreground mt-2 text-center">
            Answers to common questions about working with us.
          </p>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {data.faqs.map((f) => (
              <details key={f.q} className="interactive-card p-4 group">
                <summary className="cursor-pointer font-medium list-none flex items-center justify-between">
                  {f.q}
                  <span className="text-emerald-600">▼</span>
                </summary>
                <p className="text-sm text-muted-foreground mt-3 pt-3 border-t">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id='contact' className='py-20 border-t'>
        <div className='mx-auto max-w-6xl px-6 text-center'>
          <h2 className='text-2xl md:text-3xl font-semibold'>
            Ready to Launch?
          </h2>
          <p className='text-muted-foreground mt-2'>
            Book a free consultation to get started.
          </p>
          <div className='mt-6 flex justify-center gap-3'>
            <a
              href={`mailto:${data.company.email}`}
              className='inline-flex items-center gap-2 rounded-full bg-emerald-500 text-white px-6 py-3 text-sm font-medium shadow-sm hover:bg-emerald-600 transition'
            >
              Email Us <ArrowRight className='size-4' />
            </a>
            <a
              href={`tel:${data.company.phone}`}
              className='inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium hover:bg-white'
            >
              {data.company.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
