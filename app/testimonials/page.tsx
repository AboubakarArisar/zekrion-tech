export default function TestimonialsPage() {
  const testimonials = [
    { name: "Founder, Bounce", quote: "They ship at startup speed without compromising quality." },
    { name: "Alex Bloone", quote: "Loved the animations and speed of iteration." },
    { name: "Ani Emmadi", quote: "Unique requests handled with no problems!" },
  ];

  return (
    <main className='py-16 md:py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <h1 className='text-3xl md:text-4xl font-semibold text-center'>Testimonials</h1>
        <p className='text-muted-foreground mt-2 text-center'>What founders say about working with us.</p>
        <div className='grid md:grid-cols-3 gap-6 mt-10'>
          {testimonials.map((t, i) => (
            <div key={i} className='rounded-xl border p-6 bg-card/60'>
              <p className='text-sm md:text-base'>“{t.quote}”</p>
              <div className='text-sm text-muted-foreground mt-4'>— {t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
} 