import Link from "next/link";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { profile } from "@/content/profile";
import { featuredProjects, duration } from "@/content/projects";
import { experience } from "@/content/experience";
import { skills } from "@/content/skills";
import { education } from "@/content/education";
import { publications } from "@/content/publications";
import { patent } from "@/content/patent";
import { TenantDemo } from "@/components/tenant-demo";
import { ProjectVisual } from "@/components/project-visual";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Yasesvi Reddy Pebbeti | Software Engineer",
  "Software engineer working across web applications, data pipelines, and applied machine learning. Explore projects, experience, and research.",
  "/",
);
function SectionHeading({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        {number} / {title}
      </p>
      {children}
    </div>
  );
}
export default function Home() {
  return (
    <div className="shell">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">
            <span className="hero-role">Software Engineer</span>{" "}
            <span>United States</span>
          </p>
          <h1 id="hero-title">
            Yasesvi
            <br />
            Reddy Pebbeti<span className="accent">.</span>
          </h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <Link className="button primary" href="#work">
              Explore my work <ArrowDownRight size={18} />
            </Link>
            <Link className="button" href="/resume">
              View resume <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="social-links">
            <a href={profile.github}>GitHub ↗</a>
            <a href={profile.linkedin}>LinkedIn ↗</a>
          </div>
        </div>
        <div className="hero-diagram">
          <p className="eyebrow">A closer look at the engineering</p>
          <TenantDemo />
        </div>
      </section>
      <section id="work" className="section work-section">
        <SectionHeading number="01" title="Selected Work">
          <div className="heading-line">
            <h2>
              Built to understand.
              <br />
              <span className="muted">Designed to work.</span>
            </h2>
            <Link className="text-link" href="/projects">
              All 12 projects <ArrowUpRight size={18} />
            </Link>
          </div>
        </SectionHeading>
        {featuredProjects.map((project, index) => (
          <article
            className={`featured-project featured-${index + 1}`}
            key={project.slug}
          >
            <div className="project-copy">
              <div className="project-meta">
                <span className="mono">0{index + 1}</span>
                <span className="mono">{duration(project)}</span>
              </div>
              <p className="eyebrow">{project.category}</p>
              <h3>
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
              <p>{project.description}</p>
              <p className="project-contribution">{project.contribution}</p>
              {project.outcomes[0] && (
                <p className="outcome">{project.outcomes[0]}</p>
              )}
              <p className="tech-list">{project.technologies.join(" · ")}</p>
              <Link className="text-link" href={`/projects/${project.slug}`}>
                View case study <ArrowUpRight size={18} />
                <span className="sr-only">: {project.title}</span>
              </Link>
            </div>
            <div className="project-art">
              <ProjectVisual kind={project.visual} compact />
            </div>
          </article>
        ))}
      </section>
      <section id="about" className="section about-section">
        <SectionHeading number="02" title="About" />
        <div className="split-content">
          <h2>
            Applications, data,
            <br />
            and the systems
            <br />
            <span className="muted">behind them.</span>
          </h2>
          <div className="prose">
            <p>{profile.about}</p>
            <Link className="text-link" href="/resume">
              View my resume <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section id="experience" className="section">
        <SectionHeading number="03" title="Experience">
          <h2>Work in practice.</h2>
        </SectionHeading>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-entry" key={item.role}>
              <div>
                <p className="mono">
                  {item.start} – {item.end}
                </p>
                {item.arrangement && (
                  <p className="muted">{item.arrangement}</p>
                )}
              </div>
              <div>
                <h3>{item.role}</h3>
                <p className="organization">{item.organization}</p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section" id="skills">
        <SectionHeading number="04" title="Technical Skills">
          <h2>A practical toolkit.</h2>
        </SectionHeading>
        <dl className="skills-grid">
          {skills.map((group) => (
            <div key={group.group}>
              <dt>{group.group}</dt>
              <dd>{group.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="section" id="research">
        <SectionHeading number="05" title="Research">
          <div className="heading-line">
            <h2>Beyond implementation.</h2>
            <Link className="text-link" href="/research">
              Research & publications <ArrowUpRight size={18} />
            </Link>
          </div>
        </SectionHeading>
        <div className="research-preview">
          {publications.map((item) => (
            <article key={item.title}>
              <p className="eyebrow">
                {item.journal} / {item.date}
              </p>
              <h3>
                <a href={item.url}>
                  {item.title} <span aria-hidden="true">↗</span>
                </a>
              </h3>
              <p className="muted">Published research paper</p>
            </article>
          ))}
        </div>
        <p className="patent-note">
          <span className="mono">Patent application / {patent.year}</span>
          <Link href="/research#patent">{patent.title} ↗</Link>
          <span className="muted">
            {patent.status} · {patent.country}
          </span>
        </p>
      </section>
      <section className="section" id="education">
        <SectionHeading number="06" title="Education" />
        <div className="education-list">
          {education.map((item) => (
            <article key={item.degree}>
              <p className="mono">{item.dates}</p>
              <div>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="contact" className="section contact-section">
        <p className="eyebrow">Contact / United States</p>
        <h2>
          Get in touch<span className="accent">.</span>
        </h2>
        <div className="contact-bottom">
          <p>
            For professional opportunities or questions about my work, you can
            reach me through LinkedIn.
          </p>
          <div className="contact-links">
            <a className="button primary" href={profile.linkedin}>
              Connect on LinkedIn <ArrowUpRight size={18} />
            </a>
            <a className="text-link" href={profile.github}>
              GitHub ↗
            </a>
            <Link className="text-link" href="/resume">
              View resume ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
