import { experience, stack } from "@content/experience";
import { Tars } from "@/components/mascot/Tars";
import { InView } from "@/components/motion/InView";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t-2 border-ink bg-surface">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-sm self-start lg:mx-0">
          <picture>
            <source type="image/avif" srcSet="/media/headshot-320.avif 320w, /media/headshot-640.avif 640w" sizes="(min-width: 1024px) 384px, 80vw" />
            <img
              src="/media/headshot-640.webp"
              srcSet="/media/headshot-320.webp 320w, /media/headshot-640.webp 640w"
              sizes="(min-width: 1024px) 384px, 80vw"
              alt="Portrait of Davis Sneed"
              width={640}
              height={640}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full rounded-xl border-2 border-ink object-cover shadow-[0_6px_0_var(--ink)]"
            />
          </picture>
          <div className="absolute -bottom-8 -right-4 w-28 sm:w-32">
            <Tars pose="cheer" className="h-auto w-full" />
          </div>
        </div>

        <div>
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="h-section mt-3">
            Hi, I&apos;m Davis.
          </h2>
          <div className="lede mt-6 space-y-4">
            <p>
              I&apos;m a Seattle-area engineer and Gonzaga CS grad (&apos;25) with concentrations in software development, security and
              philosophy. That last one matters more than you&apos;d think. Teaching machines is mostly about deciding what
              &ldquo;good&rdquo; looks like and writing it down clearly.
            </p>
            <p>
              Before Fauna I was a Site Lead at Qualitest, supporting Meta&apos;s AR/VR and robotics ML data programs, and before that a
              software engineer and front-end developer.
            </p>
          </div>

          <h3 className="mt-12 text-xl font-bold">Path</h3>
          <ol className="mt-5 space-y-0 border-l-2 border-ink">
            {experience.map((r, i) => (
              <InView as="li" key={r.org} data-reveal style={{ transitionDelay: `${i * 70}ms` }} className="relative pb-7 pl-7 last:pb-0">
                <span aria-hidden="true" className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-ink ${i === 0 ? "bg-spark" : "bg-accent"}`} />
                <p className="font-mono text-sm text-ink-3">{r.period}</p>
                <p className="mt-1 font-display text-lg font-bold">
                  {r.title} <span className="font-sans text-base font-medium text-ink-2">· {r.org}</span>
                </p>
                <p className="mt-1 text-ink-2">{r.note}</p>
              </InView>
            ))}
          </ol>

          <h3 className="mt-12 text-xl font-bold">Stack</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
