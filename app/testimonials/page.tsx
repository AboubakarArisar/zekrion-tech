import Reveal from "../components/reveal";
import PageHero from "../components/page-hero";

export default function TestimonialsPage() {
  const testimonials = [
    { name: "Founder, Bounce", quote: "They ship at startup speed without compromising quality." },
    { name: "Alex Bloone", quote: "Loved the animations and speed of iteration." },
    { name: "Ani Emmadi", quote: "Unique requests handled with no problems!" },
  ];

  return (
    <main>
      <PageHero
        title="Client"
        highlight="Testimonials"
        subtitle="What founders say about working with us."
      />

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={(i % 3) * 100}>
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
    </main>
  );
}
