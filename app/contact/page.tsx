import { Mail, Phone, Clock } from "lucide-react";
import PageHero from "../components/page-hero";
import Reveal from "../components/reveal";
import ContactForm from "./contact-form";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { plan } = await searchParams;

  return (
    <main>
      <PageHero
        title="Let's"
        highlight="Build Together"
        subtitle="Tell us about your project and we'll get back within one business day."
      />

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
          <Reveal>
            <ContactForm defaultPlan={plan} />
          </Reveal>

          <Reveal delay={120} className="grid gap-4">
            {[
              { Icon: Mail, label: "Email", value: "zekriontechnologies@gmail.com", href: "mailto:zekriontechnologies@gmail.com" },
              { Icon: Phone, label: "Phone", value: "+92 (317) 034-9471", href: "tel:+923170349471" },
              { Icon: Clock, label: "Response time", value: "Within 1 business day" },
            ].map(({ Icon, label, value, href }) => (
              <div key={label} className="interactive-card spotlight-card p-6">
                <div className="flex items-center gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/20">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">{label}</div>
                    {href ? (
                      <a href={href} className="font-medium hover:text-emerald-600">{value}</a>
                    ) : (
                      <div className="font-medium">{value}</div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
