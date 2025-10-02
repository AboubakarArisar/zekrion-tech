export default function PricingPage() {
  const plans = [
    { name: "Landing Revamp", price: "$1000+", features: ["Up to 10 design requests", "7 days delivery", "Unlimited revisions"], cta: "Get Started" },
    { name: "MVP Launchpad", price: "$4,500+", popular: true, features: ["MVP in 5 weeks", "Full Stack Development", "Launch support"], cta: "Start Your MVP" },
    { name: "Custom Solutions", price: "$10,000+/mo", features: ["Branding & Framer", "Full Product Development", "Unlimited requests"], cta: "Contact Us" },
  ];

  return (
    <main className='py-16 md:py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <h1 className='text-3xl md:text-4xl font-semibold text-center'>Transparent Pricing</h1>
        <p className='text-muted-foreground mt-2 text-center'>Choose a plan that matches your goals.</p>
        <div className='grid md:grid-cols-3 gap-6 mt-10'>
          {plans.map((p) => (
            <div key={p.name} className={`rounded-2xl border p-6 bg-card/60 ${p.popular ? 'ring-2 ring-emerald-500' : ''}`}>
              <div className='flex items-center justify-between'>
                <div className='font-medium'>{p.name}</div>
                {p.popular && (
                  <span className='text-xs bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-full px-2 py-0.5'>Most Popular</span>
                )}
              </div>
              <div className='text-3xl font-semibold mt-4'>{p.price}</div>
              <ul className='text-sm text-muted-foreground mt-4 space-y-2'>
                {p.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <a href='#contact' className='mt-6 inline-flex items-center rounded-full bg-emerald-500 text-white px-4 py-2 text-sm font-medium hover:bg-emerald-600 transition'>
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
} 