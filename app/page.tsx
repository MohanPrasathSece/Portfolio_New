import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { portfolio, projects, scenes } from "@/content/portfolio";
import { ProjectDemo } from "@/components/portfolio/project-demo";
import { DeviceFrame } from "@/components/portfolio/project-art";
import { ContactLink, CopyEmail, TrickButton } from "@/components/portfolio/runtime";
import { ShootingStar } from "@/components/portfolio/shooting-star";
import { Pinwheel } from "@/components/portfolio/pinwheel";
import { site, siteUrl } from "@/content/seo";

export const metadata: Metadata = {
  title: `${site.name} | SEO, Branding & Converting Websites`,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${site.name} | SEO, Branding & Converting Websites`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | SEO, Branding & Converting Websites`,
    description: site.description,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: portfolio.founder.name,
  jobTitle: portfolio.title,
  image: `${siteUrl}/favicon.png`,
  description: site.description,
  url: siteUrl,
  email: `mailto:${portfolio.email}`,
  telephone: "+91 90254 21149",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.addressCountry,
  },
  worksFor: { "@type": "Organization", name: "Zyra Digitals", url: "https://www.zyradigitals.com/" },
  knowsAbout: site.services,
  sameAs: site.socials.map((s) => s.url),
};

export default function Home() {
  return <main id="main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
    <section className="hero grid-surface" data-character="hero" data-tour="hero" aria-labelledby="hero-heading">
      <header className="site-header"><a className="identity" href="#main"><Pinwheel className="identity-mark" /><span className="identity-copy"><strong>{portfolio.name}</strong><span>{portfolio.title}</span></span></a><ContactLink className="pill">Get in touch <span aria-hidden="true">↓</span></ContactLink></header>
      <h1 id="hero-heading"><span className="hero-firstline">{portfolio.headline.firstLine}</span>{" "}{portfolio.headline.secondLine}{" "}<em>{portfolio.headline.emphasis}</em></h1>
      <div className="hero-footer"><span>SEO. Branding.<br />Converting Websites.</span><a href="#about" className="scroll-cue">Selected work <span aria-hidden="true">↓</span></a></div>
    </section>
    <section id="about" className="introduction grid-surface" data-character="intro" data-tour="left" aria-label="About Mohan Prasath">
      <p className="bio-copy" aria-label={portfolio.biography}>{portfolio.biography.split(" ").map((word, index) => <span className="bio-word" key={index} aria-hidden="true">{word}{" "}</span>)}</p>
      <div className="intro-note"><span>SEO, branding &amp; landing pages.</span><span>Selected work ↓</span></div>
    </section>
    {projects.slice(0, 3).map((project, index) => <section key={project.slug} id={scenes[index].id} className={`project-chapter grid-surface chapter-${index}`} data-character={scenes[index].id} data-tour={scenes[index].side} data-side={scenes[index].side} style={{ "--section-color": project.color, "--section-ink": project.ink } as CSSProperties} aria-labelledby={`heading-${project.slug}`}>
      <div className="chapter-sticky"><div className="chapter-header"><div><p className="eyebrow">0{index + 1} / SELECTED WORK {!project.desktop && <span className="draft-tag">Illustrative preview</span>}</p><h2 id={`heading-${project.slug}`}>{project.title}</h2></div><Link href={`/projects/${project.slug}`} className="pill">View project <span aria-hidden="true">↗</span></Link></div><ProjectDemo project={project} sceneId={scenes[index].id} kind={scenes[index].demo} /></div><div className="chapter-lines">{scenes[index].dialogue.map((line, step) => <div className="chapter-line" data-story-step={step} key={step}><div className="chapter-bubble"><p aria-label={line}>{line.split(" ").map((word, wordIndex) => <span className="story-word" aria-hidden="true" key={wordIndex}>{word}{" "}</span>)}</p></div></div>)}</div>
    </section>)}
    <section id="work" className="all-work grid-surface" data-character="work" data-tour="badge" aria-labelledby="work-heading"><div className="work-header"><h2 id="work-heading">All work</h2><span>40+ projects</span></div><div className="work-grid">{projects.map((project, index) => <Link className={`work-card ${index % 3 === 0 ? "card-wide" : ""}`} key={project.slug} href={`/projects/${project.slug}`} data-reveal><div className="work-card-image" style={{ background: project.color }}><div className="work-card-device"><DeviceFrame project={project} /></div><div className="card-dither" aria-hidden="true" /><span className="card-arrow" aria-hidden="true">↗</span></div><div className="work-card-label"><h3>{project.title}</h3><span>{project.year || "View project ↗"}</span></div></Link>)}</div>
      <section id="experience" className="background-section" aria-labelledby="background-heading">
        <div className="background-heading" data-reveal><h2 id="background-heading">Behind the work.</h2><ContactLink className="pill">Let&apos;s connect <span aria-hidden="true">↓</span></ContactLink></div>
        <article className="about-profile-card" data-reveal>
          <div className="about-photo-frame">
            {portfolio.founder.photo ? (
              <Image src={portfolio.founder.photo} alt={portfolio.founder.name} fill sizes="(max-width: 900px) 90vw, 380px" className="about-photo-img" />
            ) : (
              <div className="about-photo-placeholder" aria-label="Portrait placeholder for Mohan Prasath S">
                <span className="about-monogram" aria-hidden="true">MP</span>
                <span className="about-photo-tag">Your photo here</span>
              </div>
            )}
            <span className="about-location-badge">{portfolio.founder.location}</span>
          </div>
          <div className="about-profile-body">
            <p className="about-role-pill">{portfolio.founder.role}</p>
            <h3>{portfolio.founder.name}</h3>
            {portfolio.founder.paragraphs.map((line) => <p className="about-bio-text" key={line}>{line}</p>)}
            <div className="about-stats">{portfolio.founder.stats.map((stat) => <div className="about-stat-pill" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
          </div>
        </article>
        <div className="spec-section">
          <div className="section-label-row" data-reveal><p className="section-kicker">What I specialize in</p></div>
          <div className="spec-grid">{portfolio.services.map((service, index) => <article className={`spec-card spec-card-${index}`} key={service.title} data-reveal><span className="spec-badge">0{index + 1}</span><h3>{service.title}</h3><p>{service.description}</p></article>)}</div>
        </div>
        <div className="skills-section">
          <div className="section-label-row" data-reveal><p className="section-kicker">Skills</p></div>
          <div className="skills-grid">{portfolio.skills.map((group) => <article className="skill-card" key={group.category} data-reveal><h3>{group.category}</h3><ul className="skill-chips">{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </div>
        <div className="approach-strip" data-reveal><p><strong>My approach</strong><span>{portfolio.approach}</span></p><ShootingStar className="approach-star" /></div>
      </section>
    </section>
    <footer id="contact" tabIndex={-1} className="contact grid-surface" data-character="contact" data-tour="outro"><div className="contact-top"><h2>Let’s grow<br /><em>your brand.</em></h2><p>{portfolio.availability}</p><CopyEmail email={portfolio.email} /></div><div className="footer-links">{portfolio.socials.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}<a href="https://www.zyradigitals.com/" target="_blank" rel="noopener noreferrer">Zyra Digitals ↗</a><Link href="/#work">Explore my work ↗</Link><a href="https://wa.me/919025421149">+91 90254 21149 ↗</a><a href={`mailto:${portfolio.email}`}>Get in touch ↗</a></div><div className="footer-meta"><span>© {new Date().getFullYear()} {portfolio.name}</span><TrickButton /></div><div className="footer-small"><p>Built by Mohan Prasath. Strategy, creativity, and measurable growth.</p><a className="back-to-top" href="#main">Back to top <ShootingStar /></a></div></footer>
  </main>;
}
