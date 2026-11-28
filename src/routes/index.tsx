import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, ArrowRight, MapPin, GraduationCap, Mail, Linkedin, Github, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import architecture from "@/assets/architecture.jpg";
import { portfolio } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  scripts: () => [
    { src: "https://cdn.botpress.cloud/webchat/v5.0/inject.js", defer: true },
    { src: "https://files.bpcontent.cloud/2026/11/28/19/20261128192105-OQGZ2LR3.js", defer: true },
  ],
  head: () => ({ meta: [
    { title: "Shashank Singh | BBA Student & Personal Portfolio" },
    { name: "description", content: "Meet Shashank Singh, a first-year BBA student at JECRC University in Jaipur. Explore his education and personal portfolio." },
    { property: "og:title", content: "Shashank Singh | BBA Student & Personal Portfolio" },
    { property: "og:description", content: "The personal portfolio of Shashank Singh, a first-year BBA student at JECRC University, Jaipur." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const sections = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="eyebrow">{number} / {children}</div>;
}

function Index() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      let current = "home";
      for (const section of sections) {
        const id = section.toLowerCase();
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 160) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) current = "contact";
      setActive(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  return <>
    <header className="site-header">
      <div className="page-container header-inner">
        <a className="wordmark" href="#home">Shashank<span>.</span></a>
        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {sections.map(section => <a key={section} href={`#${section.toLowerCase()}`} className={`nav-link ${active === section.toLowerCase() ? "active" : ""}`} aria-current={active === section.toLowerCase() ? "location" : undefined} onClick={() => setMenuOpen(false)}>{section}</a>)}
        </nav>
        <Button variant="ghost" size="icon" className="mobile-menu" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
    </header>
    <main>
      <section id="home" className="hero">
        <div className="page-container hero-inner">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" />Business student. Curious thinker.</div>
            <h1>Hi, I’m<br />Shashank <span>Singh.</span></h1>
            <p className="hero-description">First-year BBA student at JECRC University, Jaipur.</p>
            <div className="hero-actions">
              <Button asChild variant="portfolio" size="lg"><a href="#projects">View Projects <ArrowUpRight /></a></Button>
              <Button asChild variant="portfolioOutline" size="lg"><a href="#contact">Contact <ArrowRight /></a></Button>
            </div>
            <div className="hero-location"><MapPin size={13} /> Jaipur, India <span>·</span> JECRC University</div>
          </div>
          <figure className="m-0">
            <img className="hero-image" src={architecture} width={1024} height={1024} alt="White modern architecture and a geometric staircase under a clear blue sky" fetchPriority="high" />
            <figcaption className="image-caption"><span>A fresh perspective.</span><ArrowDown size={13} /></figcaption>
          </figure>
        </div>
      </section>

      <section id="about" className="portfolio-section">
        <div className="page-container section-grid">
          <div><SectionLabel number="01">About me</SectionLabel><h2 className="section-heading">A little about me.</h2>
            <p className="body-copy">I’m Shashank Singh, a first-year Bachelor of Business Administration student at JECRC University in Jaipur.</p>
            <p className="body-copy">Currently at the beginning of my undergraduate journey in business administration.</p>
          </div>
          <div className="education-summary"><GraduationCap className="education-icon" size={28} /><h3>BBA · JECRC University</h3><p>First-year undergraduate</p><p>Jaipur, India</p></div>
        </div>
      </section>

      <section id="skills" className="portfolio-section quiet-section"><div className="page-container">
        <div className="section-title-row"><div><SectionLabel number="02">Skills</SectionLabel><h2 className="section-heading">My growing toolkit.</h2></div><span className="section-number" aria-hidden="true">02</span></div>
        {portfolio.skills.length ? <div className="flex flex-wrap gap-3">{portfolio.skills.map(skill => <span key={skill} className="rounded-sm border border-border bg-background px-4 py-3 text-sm">{skill}</span>)}</div> : <p className="empty-detail">Skills to be added.</p>}
      </div></section>

      <section id="projects" className="portfolio-section"><div className="page-container">
        <div className="section-title-row"><div><SectionLabel number="03">Projects</SectionLabel><h2 className="section-heading">Learning, put into practice.</h2></div><span className="section-number" aria-hidden="true">03</span></div>
        {portfolio.projects.length ? portfolio.projects.map(project => <article key={project.name} className="education-summary"><div className="eyebrow">{project.category}</div><h3>{project.name}</h3><p>{project.description}</p><p>{project.tags.join(" · ")}</p></article>) : <p className="empty-detail">Projects to be added.</p>}
      </div></section>

      <section id="education" className="portfolio-section quiet-section"><div className="page-container">
        <SectionLabel number="04">Education</SectionLabel><h2 className="section-heading">Where I’m learning.</h2>
        <div className="education-timeline"><article className="education-entry"><span className="status-label">Currently studying · First year</span><h3>{portfolio.course}</h3><p>{portfolio.university}</p><p>{portfolio.city}</p></article></div>
      </div></section>

      <section id="contact" className="portfolio-section"><div className="page-container section-grid">
        <div><SectionLabel number="05">Contact</SectionLabel><h2 className="section-heading">Let’s connect.</h2><p className="body-copy">Jaipur, India</p></div>
        <div className="contact-list">
          <Button asChild variant="ghost" className="contact-row h-auto justify-start rounded-none px-0 whitespace-normal">
            <a href={`mailto:${portfolio.email}`} target="_blank" rel="noopener noreferrer"><Mail /><div className="min-w-0 text-left"><h3>Email</h3><p className="break-all">{portfolio.email}</p></div><ArrowUpRight className="contact-arrow" size={17} /></a>
          </Button>
          <Button asChild variant="ghost" className="contact-row h-auto justify-start rounded-none px-0 whitespace-normal">
            <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile of Shashank Singh"><Linkedin /><div className="min-w-0 text-left"><h3>LinkedIn</h3><p className="break-all">linkedin.com/in/shashank-singh-2a6004433</p></div><ArrowUpRight className="contact-arrow" size={17} /></a>
          </Button>
          <Button asChild variant="ghost" className="contact-row h-auto justify-start rounded-none px-0 whitespace-normal">
            <a href={portfolio.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile of Shashank Singh"><Github /><div className="min-w-0 text-left"><h3>GitHub</h3><p className="break-all">github.com/shashanksingh240309-prog</p></div><ArrowUpRight className="contact-arrow" size={17} /></a>
          </Button>
        </div>
      </div></section>
    </main>
    <footer><div className="page-container footer-inner"><span className="footer-name">Shashank Singh<span className="text-primary">.</span></span><p>Business student · Jaipur, India</p><Button asChild variant="ghost" size="icon"><a href={`mailto:${portfolio.email}`} target="_blank" rel="noopener noreferrer" aria-label="Email Shashank Singh" title="Email Shashank Singh"><Mail /></a></Button></div></footer>
  </>;
}
