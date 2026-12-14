import type { Project } from "@/lib/content";
import { InView } from "@/components/motion/InView";
import AgentTerminal from "@/components/scenes/AgentTerminal";

function ProjectLinks({ p }: { p: Project }) {
  const links = [
    p.links.repo && { href: p.links.repo, label: "Code on GitHub" },
    p.links.site && { href: p.links.site, label: `Visit ${new URL(p.links.site).hostname}` },
  ].filter(Boolean) as { href: string; label: string }[];
  if (!links.length) return null;
  return (
    <div className="mt-auto flex flex-wrap gap-4 pt-2">
      {links.map((l) => (
        <a key={l.href} className="link font-semibold" href={l.href} target="_blank" rel="noopener noreferrer">
          {l.label} <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Built with">
      {tags.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}

/** 28 little agents switching on one after another. */
function AgentGrid() {
  return (
    <InView className="agent-grid grid w-full grid-cols-7 gap-2 rounded-lg border-2 border-ink bg-surface p-4 sm:gap-3 sm:p-5" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <span key={i} style={{ animationDelay: `${i * 45}ms` }} className="agent-cell aspect-square rounded-[30%] border-2 border-ink">
          <span className="agent-eyes" />
        </span>
      ))}
    </InView>
  );
}

function Cover({ p }: { p: Project }) {
  if (!p.cover) return null;
  return (
    <picture>
      <source type="image/avif" srcSet={`${p.cover}-640.avif 640w, ${p.cover}-1280.avif 1280w`} sizes="(min-width: 1024px) 540px, 92vw" />
      <img
        src={`${p.cover}-640.webp`}
        srcSet={`${p.cover}-640.webp 640w, ${p.cover}-1280.webp 1280w`}
        sizes="(min-width: 1024px) 540px, 92vw"
        alt={p.coverAlt}
        width={1280}
        height={800}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full rounded-md border-2 border-ink object-cover object-top"
      />
    </picture>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const [featured, ...rest] = projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="wrap">
        <p className="eyebrow">Projects</p>
        <h2 id="projects-title" className="h-section mt-3 max-w-[24ch]">
          AI agents I build on my own hardware
        </h2>

        {featured && (
          <InView as="article" data-reveal className={`card mt-12 grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1fr] tone-${featured.tone}`}>
            <div className="flex flex-col gap-4">
              <p className="eyebrow">
                Featured · {featured.role} · {featured.year}
              </p>
              <h3 className="text-3xl font-extrabold sm:text-4xl">{featured.title}</h3>
              <p className="lede">{featured.summary}</p>
              {featured.detail && <p className="text-ink-2">{featured.detail}</p>}
              <Tags tags={featured.tags} />
              <ProjectLinks p={featured} />
            </div>
            <div className="flex w-full items-center">
              <AgentGrid />
            </div>
          </InView>
        )}

        <ul className="mt-6 grid gap-6 lg:grid-cols-3">
          {rest.map((p, i) => (
            <InView
              as="li"
              key={p.slug}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
              className={`card card-hover flex flex-col gap-4 p-6 tone-${p.tone}`}
            >
              <p className="eyebrow">
                {p.role} · {p.year}
              </p>
              <h3 className="text-2xl font-extrabold">{p.title}</h3>
              <p className="text-ink-2">{p.summary}</p>
              {p.slug === "tars" && <AgentTerminal />}
              <Cover p={p} />
              {p.detail && p.slug !== "tars" && <p className="text-[0.9375rem] text-ink-2">{p.detail}</p>}
              <Tags tags={p.tags} />
              <ProjectLinks p={p} />
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}
