import { site } from "@content/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="wrap">
        <div className="card relative overflow-hidden p-8 tone-butter sm:p-12 lg:p-16">
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/60" />
          <div aria-hidden="true" className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-peach" />
          <div className="relative max-w-2xl">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="h-section mt-3">
              Let&apos;s build something that thinks.
            </h2>
            <p className="lede mt-5">
              Robot learning, AI agents, automation. If you&apos;re working on any of it, I&apos;d like to hear about it. Email is the
              fastest way to reach me.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <a className="btn" href={site.resume} target="_blank" rel="noopener noreferrer">
                Résumé<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a className="btn" href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
