import { fauna } from "@content/fauna";
import { InView } from "@/components/motion/InView";
import TeleopScene from "@/components/scenes/TeleopScene";

export function FeaturedFauna() {
  return (
    <section id="work" aria-labelledby="work-title" className="section on-dark relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_80%_20%,black,transparent_70%)]" />
      <div className="wrap relative">
        <p className="eyebrow">Featured · Robotics</p>
        <h2 id="work-title" className="h-section mt-3">
          Teaching robots at Amazon Fauna
        </h2>
        <p className="mt-3 font-medium text-ink-2">
          {fauna.title} · {fauna.org}
        </p>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{fauna.intro}</p>
            <p className="lede mt-5">{fauna.body}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
              {fauna.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <TeleopScene />
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {fauna.cards.map((c, i) => (
            <InView as="li" key={c.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }} className="rounded-lg border border-line bg-white/[0.04] p-6 transition-colors duration-300 hover:border-line-strong hover:bg-white/[0.07]">
              <span aria-hidden="true" className="mb-4 block font-mono text-sm text-accent">0{i + 1}</span>
              <h3 className="text-lg font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 text-ink-2">{c.body}</p>
            </InView>
          ))}
        </ul>

      </div>
    </section>
  );
}
