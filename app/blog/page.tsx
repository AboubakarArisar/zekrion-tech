export default function BlogPage() {
  const posts = [
    { title: "Shipping MVPs in Weeks", excerpt: "How we reduce scope and ship faster.", date: "Oct 2025" },
    { title: "Design Systems that Convert", excerpt: "Patterns for conversion-first design.", date: "Oct 2025" },
    { title: "AI Agents for Support", excerpt: "Automating tier-1 support with agents.", date: "Oct 2025" },
  ];

  return (
    <main className='py-16 md:py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <h1 className='text-3xl md:text-4xl font-semibold text-center'>Blog</h1>
        <p className='text-muted-foreground mt-2 text-center'>Ideas and lessons learned while shipping products.</p>
        <div className='grid md:grid-cols-3 gap-6 mt-10'>
          {posts.map((p) => (
            <article key={p.title} className='rounded-xl border p-6 bg-card/60'>
              <div className='text-xs text-muted-foreground'>{p.date}</div>
              <h2 className='mt-2 font-medium'>{p.title}</h2>
              <p className='text-sm text-muted-foreground mt-2'>{p.excerpt}</p>
              <a href='#' className='inline-block mt-4 text-emerald-700 hover:underline text-sm'>Read more →</a>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
} 