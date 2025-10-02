export default function TeamPage() {
  const team = [
    {
      name: "Zohaib Muhammad",
      role: "CEO & Founder",
      category: "Leadership",
      description: "Visionary leader driving innovation and strategic growth.",
      image:
        "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434290/team1_iv4erp.jpg",
    },
    {
      name: "Abou Bakar Arisar",
      role: "Tech Lead & Full stack Developer",
      category: "Engineering",
      description: "Technical architect building scalable solutions.",
      image:
        "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759436230/link_zecyre.jpg",
    },
    {
      name: "Aftab Ahmed",
      role: "Networking Head & External Affairs",
      category: "Business",
      description: "Building partnerships and expanding our network.",
      image:
        "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434290/IMG-20250607-WA0099_abxv0j.jpg",
    },
    {
      name: "Muhammad Abdullah",
      role: "Tech Assistant & Digital Marketing Lead",
      category: "Marketing",
      description: "Driving growth through digital strategies.",
      image:
        "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434290/team1_iv4erp.jpg",
    },
  ];

  return (
    <main className='py-16 md:py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <h1 className='text-3xl md:text-4xl font-semibold text-center'>
          Our Team
        </h1>
        <p className='text-muted-foreground mt-2 text-center'>
          The people who turn ideas into products.
        </p>

        {/* Team Cards - 2x2 Grid */}
        <div className='grid md:grid-cols-2 gap-8 mt-12'>
          {team.map((member, index) => (
            <div key={member.name} className='interactive-card p-8'>
              <div className='flex items-start gap-6'>
                {/* Avatar */}
                <div className='flex-shrink-0'>
                  <img
                    src={member.image}
                    alt={member.name}
                    className='h-20 w-20 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center text-3xl border-2 border-emerald-300'
                  />
                </div>

                {/* Content */}
                <div className='flex-1'>
                  <div className='flex items-center gap-2 mb-2'>
                    <span className='text-xs font-medium text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full'>
                      {member.category}
                    </span>
                  </div>

                  <h3 className='text-xl font-semibold mb-1'>{member.name}</h3>
                  <p className='text-sm font-medium text-emerald-600 mb-3'>
                    {member.role}
                  </p>
                  <p className='text-sm text-muted-foreground leading-relaxed'>
                    {member.description}
                  </p>

                  {/* Contact Links */}
                  <div className='flex gap-3 mt-4'>
                    <a
                      href='#'
                      className='text-xs text-emerald-600 hover:text-emerald-700 font-medium'
                    >
                      LinkedIn →
                    </a>
                    <a
                      href='#'
                      className='text-xs text-emerald-600 hover:text-emerald-700 font-medium'
                    >
                      Email →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Team Stats */}
        <div className='mt-16 grid grid-cols-2 md:grid-cols-4 gap-6'>
          <div className='text-center'>
            <div className='text-2xl font-bold text-emerald-600'>4</div>
            <div className='text-sm text-muted-foreground'>Team Members</div>
          </div>
          <div className='text-center'>
            <div className='text-2xl font-bold text-emerald-600'>25+</div>
            <div className='text-sm text-muted-foreground'>
              Projects Delivered
            </div>
          </div>
          <div className='text-center'>
            <div className='text-2xl font-bold text-emerald-600'>4+</div>
            <div className='text-sm text-muted-foreground'>
              Years Experience
            </div>
          </div>
          <div className='text-center'>
            <div className='text-2xl font-bold text-emerald-600'>100%</div>
            <div className='text-sm text-muted-foreground'>
              Client Satisfaction
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
