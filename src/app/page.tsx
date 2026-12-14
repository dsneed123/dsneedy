import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { FeaturedFauna } from "@/components/sections/FeaturedFauna";
import { Hero } from "@/components/sections/Hero";
import { Pillars } from "@/components/sections/Pillars";
import { Projects } from "@/components/sections/Projects";
import { getProjects } from "@/lib/content";

export default function Home() {
  const projects = getProjects();
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Pillars />
        <FeaturedFauna />
        <Projects projects={projects} />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
