import { pillars } from "@content/pillars";
import { InView } from "@/components/motion/InView";
import AutomationSwarm from "@/components/scenes/AutomationSwarm";
import { MiniTeleop, MiniTerminal } from "@/components/scenes/MiniScenes";

const scenes = {
  learn: <MiniTeleop />,
  automate: <AutomationSwarm />,
  agents: <MiniTerminal />,
};

export function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="section pt-0">
      <div className="wrap">
        <p className="eyebrow">What I do</p>
        <h2 id="pillars-title" className="h-section mt-3 max-w-[22ch]">
          I work where AI meets the physical world.
        </h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <InView
              as="li"
              key={p.id}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
              className={`card card-hover flex flex-col gap-5 p-6 tone-${p.tone}`}
            >
              <div className="overflow-hidden rounded-md bg-surface/70 p-3">{scenes[p.id]}</div>
              <h3 className="text-2xl font-bold leading-tight">{p.title}</h3>
              <p className="text-ink-2">{p.body}</p>
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}
