import Link from "next/link";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { profile } from "@/content/profile";
import { featuredProjects, projects } from "@/content/projects";
import { duration } from "@/lib/project-format";
import { experience } from "@/content/experience";
import { skills } from "@/content/skills";
import { education } from "@/content/education";
import { publications } from "@/content/publications";
import { patent } from "@/content/patent";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Yasesvi Reddy Pebbeti | Software Engineer",
  "Early-career software engineer with experience in web applications, Python research pipelines, and academic machine learning. Explore experience, projects, and research.",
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
            <span className="hero-role">{profile.title}</span>
            <span>{profile.location}</span>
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
        <aside className="hero-highlights" aria-label="Professional highlights">
          <p className="eyebrow">Background at a glance</p>
          <dl>
            <div>
              <dt>Education</dt>
              <dd>
                Master’s in Computer Science
                <span>SUNY Polytechnic Institute</span>
              </dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>
                Two internships<span>Frontend development and research</span>
              </dd>
            </div>
            <div>
              <dt>Research & data</dt>
              <dd>
                Graduate Assistant
                <span>Python pipelines and faculty research</span>
              </dd>
            </div>
          </dl>
        </aside>
      </section>
      <section id="about" className="section about-summary">
        <SectionHeading number="01" title="About">
          <h2>Software, data, and applied research.</h2>
        </SectionHeading>
        <div className="prose">
          <p>{profile.about}</p>
          <Link className="text-link" href="/about">
            More about me <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section id="experience" className="section">
        <SectionHeading number="02" title="Experience">
          <h2>Professional experience</h2>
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
                  {item.homepageBullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="work" className="section work-section">
        <SectionHeading number="03" title="Projects">
          <div className="heading-line">
            <h2>Selected engineering projects</h2>
            <Link className="text-link" href="/projects">
              All {projects.length} projects <ArrowUpRight size={18} />
            </Link>
          </div>
        </SectionHeading>
        <div className="featured-grid">
          {featuredProjects.map((project, index) => (
            <article className="project-preview" key={project.slug}>
              <div className="project-meta">
                <span className="mono">0{index + 1}</span>
                <span className="mono">{duration(project)}</span>
              </div>
              <p className="eyebrow">{project.category}</p>
              <h3>
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
              <p className="project-description">{project.description}</p>
              {project.contribution && (
                <p className="project-contribution">
                  <span>My contribution</span>
                  {project.contribution}
                </p>
              )}
              <p className="tech-list">
                {project.technologies.slice(0, 5).join(" · ")}
              </p>
              <Link className="text-link" href={`/projects/${project.slug}`}>
                View project <ArrowUpRight size={18} />
                <span className="sr-only">: {project.title}</span>
              </Link>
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
      <section className="section" id="education">
        <SectionHeading number="05" title="Education">
          <h2>Education</h2>
        </SectionHeading>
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
      <section className="section" id="research">
        <SectionHeading number="06" title="Research">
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
                {item.journal} /{" "}
                <time dateTime={item.published}>{item.date}</time>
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
      <section id="contact" className="section contact-section">
        <p className="eyebrow">Contact / {profile.location}</p>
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
