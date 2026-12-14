import { site } from "@content/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="wrap">
        <div className="on-dark relative overflow-hidden rounded-xl p-8 sm:p-12 lg:p-16">
          <div aria-hidden="true" className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgb(124_200_255/30%),transparent)]" />
          <div aria-hidden="true" className="absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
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
