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
    <section aria-labelledby="pillars-title" className="section pt-6 md:pt-0">
      <div className="wrap">
        <p className="eyebrow">What I do</p>
        <h2 id="pillars-title" className="h-section mt-3 max-w-[22ch]">
          I work where AI meets the physical world.
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <InView
              as="li"
              key={p.id}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
              className="card card-hover flex flex-col gap-5 p-6"
            >
              <div className={`panel overflow-hidden p-3 tone-${p.tone}`}>{scenes[p.id]}</div>
              <h3 className="text-xl font-semibold leading-tight tracking-tight sm:text-2xl">{p.title}</h3>
              <p className="text-ink-2">{p.body}</p>
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}
