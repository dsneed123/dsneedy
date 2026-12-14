import { hero, site } from "@content/site";
import { Tars } from "@/components/mascot/Tars";
import { HeroParticles } from "@/components/scenes/lazy";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Soft lab-light blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 -top-32 h-[520px] w-[520px] rounded-full bg-sky" />
        <div className="absolute -left-40 top-1/2 h-[360px] w-[360px] rounded-full bg-peach/70" />
        <div className="absolute bottom-[-120px] right-1/3 h-[260px] w-[260px] rounded-full bg-mint/80" />
        <div className="absolute inset-0 bg-dots [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="wrap grid items-center gap-10 pb-20 pt-10 sm:pt-16 md:grid-cols-[1.3fr_0.7fr] md:pb-28 md:pt-20">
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
          <p className="lede mt-7 max-w-[38ch]">{hero.subhead}</p>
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

        <div className="relative mx-auto w-[min(76vw,340px)] md:w-full">
          <Tars pose="wave" track label="TARS, a small friendly robot, waving hello" className="h-auto w-full drop-shadow-[0_18px_24px_rgb(20_35_58/12%)]" />
        </div>
      </div>
    </section>
  );
}
