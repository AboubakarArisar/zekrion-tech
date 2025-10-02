export default function StudioPage() {
  const steps = [
    {
      step: "1",
      title: "Discovery Call",
      description: "We listen to your idea, understand your vision, and validate the concept with market research.",
      duration: "30 min",
      icon: "💡"
    },
    {
      step: "2", 
      title: "Product Strategy",
      description: "Define product scope, user stories, and technical requirements. Create a roadmap for launch.",
      duration: "1 week",
      icon: "📋"
    },
    {
      step: "3",
      title: "Design & Prototype", 
      description: "Create wireframes, user flows, and high-fidelity designs. Build interactive prototypes.",
      duration: "1 week",
      icon: "��"
    },
    {
      step: "4",
      title: "Development",
      description: "Build your product with modern tech stack. Regular updates and testing throughout.",
      duration: "3 weeks", 
      icon: "⚡"
    },
    {
      step: "5",
      title: "Launch & Scale",
      description: "Deploy to production, monitor performance, and provide ongoing support for growth.",
      duration: "Ongoing",
      icon: "🚀"
    }
  ];

  return (
    <main className='py-16 md:py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <h1 className='text-3xl md:text-4xl font-semibold text-center'>Studio</h1>
        <p className='text-muted-foreground mt-2 text-center max-w-2xl mx-auto'>
          From your idea to a live, revenue-generating product. Our proven process takes you from concept to launch in 5 weeks.
        </p>
        
        {/* Process Steps as Cards */}
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12'>
          {steps.map((s, i) => (
            <div key={s.step} className='interactive-card p-6'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='h-12 w-12 rounded-lg bg-emerald-100 text-emerald-900 flex items-center justify-center text-xl'>
                  {s.icon}
                </div>
                <div>
                  <span className='text-sm font-medium text-emerald-600'>Step {s.step}</span>
                  <div className='text-xs text-muted-foreground'>{s.duration}</div>
                </div>
              </div>
              <h3 className='text-lg font-semibold mb-2'>{s.title}</h3>
              <p className='text-sm text-muted-foreground'>{s.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className='mt-16 text-center'>
          <h2 className='text-2xl font-semibold mb-4'>Ready to turn your idea into reality?</h2>
          <p className='text-muted-foreground mb-6'>Book a free discovery call to get started.</p>
          <a href='#contact' className='inline-flex items-center rounded-full bg-emerald-500 text-white px-6 py-3 text-sm font-semibold hover:bg-emerald-600 transition'>
            Book Discovery Call
          </a>
        </div>
      </div>
    </main>
  );
}
