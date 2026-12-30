import { profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import { skills } from "@/content/skills";
import { featuredProjects } from "@/content/projects";
import { publications } from "@/content/publications";
import { patent } from "@/content/patent";
import { PrintButton } from "@/components/print-button";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Resume",
  "Public, printable software engineering resume for Yasesvi Reddy Pebbeti.",
  "/resume",
);
export default function Resume() {
  return (
    <div className="shell page-content resume-page">
      <div className="resume-toolbar">
        <p className="eyebrow">Public resume / US Letter</p>
        <PrintButton />
      </div>
      <article className="resume-document">
        <header className="resume-heading">
          <h1>{profile.name}</h1>
          <p>
            {profile.title} · {profile.location}
          </p>
          <div>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
          </div>
        </header>
        <section>
          <h2>Professional summary</h2>
          <p>
            Software engineer with experience building React and Next.js
            interfaces, Python data pipelines, and academic machine learning
            applications. Master&apos;s degree in Computer Science from SUNY
            Polytechnic Institute.
          </p>
        </section>
        <section>
          <h2>Technical skills</h2>
          <dl className="resume-skills">
            {skills.map((group) => (
              <div key={group.group}>
                <dt>{group.group}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2>Professional experience</h2>
          {experience.map((item) => (
            <div className="resume-entry" key={item.role}>
              <div className="resume-entry-heading">
                <h3>
                  {item.role} · {item.organization}
                </h3>
                <span>
                  {item.start} – {item.end}
                </span>
              </div>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <section>
          <h2>Selected projects</h2>
          {featuredProjects.map((project) => (
            <div className="resume-project" key={project.slug}>
              <h3>{project.title}</h3>
              <p>
                {project.slug === "nutrition-deficiency-detection"
                  ? "Academic anemia-screening study using MobileNetV2 and structured-data classifiers; Random Forest achieved 96.89% dataset accuracy, without clinical validation."
                  : project.slug === "multi-tenant-saas-frontend"
                    ? "Reusable React components and configuration-based routing; frontend prototype verified across nine subdomains."
                    : project.description}
              </p>
            </div>
          ))}
        </section>
        <section>
          <h2>Education</h2>
          {education.map((item) => (
            <div className="resume-education" key={item.degree}>
              <p>
                <strong>{item.degree}</strong> · {item.institution}
              </p>
              <span>{item.dates}</span>
            </div>
          ))}
        </section>
        <section>
          <h2>Publications & patent application</h2>
          {publications.map((item) => (
            <p className="resume-publication" key={item.title}>
              {item.title} · {item.journal}, {item.date}.
            </p>
          ))}
          <p className="resume-publication">
            {patent.title} · {patent.country}, {patent.number}, {patent.year}.{" "}
            {patent.status}.
          </p>
        </section>
      </article>
    </div>
  );
}
