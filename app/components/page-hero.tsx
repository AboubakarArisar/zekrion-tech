import Reveal from "./reveal";

// Shared hero band for subpages: aurora glow + masked grid + gradient title.
export default function PageHero({
  title,
  highlight,
  subtitle,
}: {
  title: string;
  highlight?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-24 pb-4">
      <div className="mx-auto max-w-6xl px-6">
        <div className="aurora relative overflow-hidden rounded-[2rem] border bg-secondary/40 p-10 md:p-16 text-center">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <Reveal className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
              {title} {highlight && <span className="gradient-text">{highlight}</span>}
            </h1>
            {subtitle && (
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
                {subtitle}
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
