import { Plan } from "../components/pricing-cards";

export const plans: Plan[] = [
  {
    name: "Landing Page",
    price: "$299",
    tagline: "Validate your idea with a page that converts.",
    features: [
      "Single-page responsive design",
      "Custom animations & interactions",
      "Mobile-first & SEO-ready",
      "Contact form integration",
      "5-7 days delivery",
      "2 rounds of revisions",
    ],
    cta: "Get Started",
  },
  {
    name: "MVP Launch",
    price: "$899",
    popular: true,
    tagline: "Everything you need to ship your first product.",
    features: [
      "Up to 5 core screens",
      "Full-stack development",
      "Auth, database & API",
      "Payments integration",
      "Deployment & launch support",
      "14 days post-launch support",
    ],
    cta: "Start Your MVP",
  },
  {
    name: "Growth Retainer",
    price: "$499",
    period: "/mo",
    tagline: "Your ongoing product & design partner.",
    features: [
      "Ongoing design & development",
      "Dedicated developer",
      "Priority support",
      "Monthly strategy call",
      "Unlimited small requests",
      "Cancel anytime",
    ],
    cta: "Contact Us",
  },
];
