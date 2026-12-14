import { hero, site } from "@content/site";
import { Tars } from "@/components/mascot/Tars";
import { HeroParticles } from "@/components/scenes/lazy";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Lab-light glow over a faint engineering grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(124_200_255/38%),transparent)]" />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_75%)]" />
      </div>

      <div className="wrap grid items-center gap-8 pb-16 pt-10 sm:pt-14 md:grid-cols-[1.3fr_0.7fr] md:gap-10 md:pb-24 md:pt-16">
        <div className="relative">
          <HeroParticles targetId="hero-accent" />
          <p className="eyebrow flex flex-wrap gap-x-3 gap-y-1">
            {hero.eyebrow.map((e, i) => (
              <span key={e} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-spark" />}
                {e}
              </span>
            ))}
          </p>
          <h1 id="hero-title" className="h-display mt-5">
            {hero.headline.before}
            <span id="hero-accent" className="text-accent-ink">
              {hero.headline.accent}
            </span>
            {hero.headline.after}
          </h1>
          <p className="lede mt-8 max-w-[40ch]">{hero.subhead}</p>
          <p className="mt-4 max-w-[46ch] font-medium text-ink-2">{hero.role}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="btn btn-primary" href="#work">
              See the robotics work <span aria-hidden="true">↓</span>
            </a>
            <a className="btn" href={site.resume} target="_blank" rel="noopener noreferrer">
              Résumé<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="btn" href={`mailto:${site.email}`}>
              Email me
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-[min(56vw,230px)] md:w-full md:max-w-[340px]">
          <Tars pose="wave" track label="TARS, the site's robot, waving hello" className="h-auto w-full" />
        </div>
      </div>
    </section>
  );
}
