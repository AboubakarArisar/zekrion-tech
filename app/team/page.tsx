export default function TeamPage() {
  const team = [
    { name: "Zohaib Muhammad", role: "CEO & Founder", image: "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434290/team1_iv4erp.jpg" },
    { name: "Abou Bakar Arisar", role: "Tech Lead & Full stack Developer", image: "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759436230/link_zecyre.jpg" },
    { name: "Aftab Ahmed", role: "Networking Head & External Affairs", image: "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434259/zekrion_logo_mluaaf.png" },
    { name: "Muhammad Abdullah", role: "Tech Assistant & Digital Marketing Lead", image: "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434259/zekrion_logo_mluaaf.png" },
  ];

  return (
    <main className='py-16 md:py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <h1 className='text-3xl md:text-4xl font-semibold text-center'>Our Team</h1>
        <p className='text-muted-foreground mt-2 text-center'>The people who turn ideas into products.</p>
        <div className='grid sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10'>
          {team.map((m) => (
            <div key={m.name} className='interactive-card p-6 text-center'>
              <div className='h-20 w-20 mx-auto rounded-full bg-emerald-100 border border-emerald-200'>
                <img src={m.image} alt={m.name} className='w-full h-full object-cover rounded-full' />
              </div>
              <div className='mt-3 font-medium'>{m.name}</div>
              <div className='text-xs text-muted-foreground'>{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
} 