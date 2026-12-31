import { ProjectIndex } from "@/components/project-index";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Projects",
  "Twelve projects across web development, machine learning, computer vision, and systems programming.",
  "/projects",
);
export default function Projects() {
  return (
    <div className="shell page-content">
      <p className="eyebrow">Project archive / 2023—2026</p>
      <h1>
        Work, in detail<span className="accent">.</span>
      </h1>
      <p className="page-intro">
        Applications, experiments, and systems. A chronological record of what I
        built and what I investigated.
      </p>
      <ProjectIndex
        projects={projects.map(
          ({
            slug,
            title,
            start,
            end,
            category,
            categories,
            technologies,
            description,
            presentation,
          }) => ({
            slug,
            title,
            start,
            end,
            category,
            categories,
            technologies,
            description,
            presentation,
          }),
        )}
      />
    </div>
  );
}
