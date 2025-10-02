export default function ShowcasePage() {
  const projects = [
    { title: "Finance", category: "Web development" },
    { title: "Orizon", category: "Web development" },
    { title: "Fundo", category: "Web design" },
    { title: "Brawlhalla", category: "Applications" },
    { title: "DSM.", category: "Web design" },
    { title: "MetaSpark", category: "Web design" },
  ];

  return (
    <main className='py-16 md:py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <h1 className='text-3xl md:text-4xl font-semibold text-center'>Showcase</h1>
        <p className='text-muted-foreground mt-2 text-center'>A selection of our recent work.</p>
        <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10'>
          {projects.map((p) => (
            <div key={p.title} className='rounded-xl border p-6 bg-card/60'>
              <div className='h-32 rounded-lg bg-emerald-100/60 border border-emerald-200' />
              <div className='mt-3 font-medium'>{p.title}</div>
              <div className='text-xs text-muted-foreground'>{p.category}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
} 