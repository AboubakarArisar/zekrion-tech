import PageHero from "../components/page-hero";
import PricingCards from "../components/pricing-cards";
import { plans } from "./plans";

export default function PricingPage() {
  return (
    <main>
      <PageHero
        title="Transparent"
        highlight="Pricing"
        subtitle="Clear plans that match the work. No hidden fees."
      />
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <PricingCards plans={plans} />
        </div>
      </section>
    </main>
  );
}
