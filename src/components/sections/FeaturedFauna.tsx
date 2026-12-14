import { fauna } from "@content/fauna";
import { InView } from "@/components/motion/InView";
import LearningPipeline from "@/components/scenes/LearningPipeline";
import TeleopScene from "@/components/scenes/TeleopScene";

export function FeaturedFauna() {
  return (
    <section id="work" aria-labelledby="work-title" className="section border-y-2 border-ink bg-sky/60">
      <div className="wrap">
        <p className="eyebrow">Featured · Robotics</p>
        <h2 id="work-title" className="h-section mt-3">
          Teaching robots at Amazon Fauna
        </h2>
        <p className="mt-3 font-medium text-ink-2">
          {fauna.title} · {fauna.org}
        </p>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">{fauna.intro}</p>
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

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {fauna.cards.map((c, i) => (
            <InView as="li" key={c.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }} className="card card-hover p-6">
              <span aria-hidden="true" className="mb-4 block h-3 w-3 rounded-full bg-spark ring-4 ring-butter" />
              <h3 className="text-xl font-bold">{c.title}</h3>
              <p className="mt-2 text-ink-2">{c.body}</p>
            </InView>
          ))}
        </ul>

        <div className="mt-20">
          <LearningPipeline />
        </div>
      </div>
    </section>
  );
}
