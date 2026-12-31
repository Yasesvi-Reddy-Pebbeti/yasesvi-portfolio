import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { duration } from "@/lib/project-format";
import { ProjectVisual } from "@/components/project-visual";
import { pageMetadata } from "@/lib/metadata";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return pageMetadata(project.title, project.description, `/projects/${slug}`);
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];
  return (
    <article className="shell page-content case-study">
      <Link href="/projects" className="text-link back-link">
        ← Project archive
      </Link>
      <p className="eyebrow">{project.category}</p>
      <h1>{project.title}</h1>
      {project.subtitle && <p className="case-subtitle">{project.subtitle}</p>}
      <p className="mono case-date">{duration(project)}</p>
      <p className="page-intro">{project.description}</p>
      {project.presentation === "summary" && (
        <p className="summary-label mono">Project summary</p>
      )}
      {project.visual && (
        <div className="case-visual">
          <ProjectVisual kind={project.visual} />
        </div>
      )}
      <div className="case-body">
        <section>
          <h2>
            {project.presentation === "summary"
              ? "Project summary"
              : "Overview"}
          </h2>
          {project.details.map((detail) => (
            <p key={detail}>{detail}</p>
          ))}
        </section>
        {project.contribution && (
          <section>
            <h2>My contribution</h2>
            <p>{project.contribution}</p>
          </section>
        )}
        {project.technologies.length > 0 && (
          <section>
            <h2>Technologies</h2>
            <p>{project.technologies.join(" · ")}</p>
          </section>
        )}
        {project.outcomes.length > 0 && (
          <section>
            <h2>Results</h2>
            <ul>
              {project.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </section>
        )}
        {project.limitations.length > 0 && (
          <section>
            <h2>Scope & limitations</h2>
            <ul>
              {project.limitations.map((limitation) => (
                <li key={limitation}>{limitation}</li>
              ))}
            </ul>
          </section>
        )}
        {(project.publicationUrl || project.githubUrl || project.liveUrl) && (
          <section>
            <h2>Further reading</h2>
            <div className="resource-links">
              {project.publicationUrl && (
                <a href={project.publicationUrl} className="text-link">
                  Read the publication ↗
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} className="text-link">
                  Source code ↗
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} className="text-link">
                  Live demonstration ↗
                </a>
              )}
            </div>
          </section>
        )}
      </div>
      <nav className="next-project" aria-label="Next project">
        <span className="eyebrow">Next project</span>
        <Link href={`/projects/${next.slug}`}>
          {next.title} <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </article>
  );
}
