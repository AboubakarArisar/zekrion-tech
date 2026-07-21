import Reveal from "../components/reveal";
import Counter from "../components/counter";
import PageHero from "../components/page-hero";

export default function TeamPage() {
  const team = [
    { name: "Zohaib Muhammad", role: "CEO & Founder", category: "Leadership", description: "Visionary leader driving innovation and strategic growth.", image: "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434290/team1_iv4erp.jpg" },
    { name: "Abou Bakar Arisar", role: "Tech Lead & Full stack Developer", category: "Engineering", description: "Technical architect building scalable solutions.", image: "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759436230/link_zecyre.jpg" },
    { name: "Aftab Ahmed", role: "Networking Head & External Affairs", category: "Business", description: "Building partnerships and expanding our network.", image: "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434290/IMG-20250607-WA0099_abxv0j.jpg" },
    { name: "Muhammad Abdullah", role: "Tech Assistant & Digital Marketing Lead", category: "Marketing", description: "Driving growth through digital strategies.", image: "https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434290/team1_iv4erp.jpg" },
  ];

  const stats = [
    { value: "4", label: "Team Members" },
    { value: "25+", label: "Projects Delivered" },
    { value: "4+", label: "Years Experience" },
    { value: "100%", label: "Client Satisfaction" },
  ];

  return (
    <main>
      <PageHero
        title="Our"
        highlight="Team"
        subtitle="The people who turn ideas into products."
      />

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={(i % 2) * 100}>
                <div className="interactive-card spotlight-card h-full p-8">
                  <div className="flex items-start gap-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-20 w-20 flex-shrink-0 rounded-full border-2 border-emerald-300 object-cover"
                    />
                    <div className="flex-1">
                      <span className="text-xs font-medium text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded-full">
                        {member.category}
                      </span>
                      <h3 className="text-xl font-semibold mb-1 mt-2">{member.name}</h3>
                      <p className="text-sm font-medium text-emerald-600 mb-3">{member.role}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
                      <div className="flex gap-3 mt-4">
                        <a href="#" className="text-xs font-medium text-emerald-600 hover:text-emerald-700">LinkedIn →</a>
                        <a href="#" className="text-xs font-medium text-emerald-600 hover:text-emerald-700">Email →</a>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90}>
                <div className="interactive-card gradient-ring p-6 text-center">
                  <div className="text-3xl md:text-4xl font-semibold gradient-text">
                    <Counter value={s.value} />
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
