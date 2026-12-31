"use client";
import { useState } from "react";
import Link from "next/link";
import { categories, duration } from "@/lib/project-format";
import type { ProjectSummary } from "@/types/portfolio";
export function ProjectIndex({ projects }: { projects: ProjectSummary[] }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const visible = projects.filter(
    (project) => filter === "All" || project.categories.includes(filter),
  );
  return (
    <>
      <div
        className="filters"
        role="group"
        aria-label="Filter projects by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
            <span>
              {category === "All"
                ? projects.length
                : projects.filter((project) =>
                    project.categories.includes(category),
                  ).length}
            </span>
          </button>
        ))}
      </div>
      <p className="mono archive-count" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} /{" "}
        {filter}
      </p>
      <div className="project-index">
        {visible.map((project, index) => (
          <article key={project.slug} data-project-slug={project.slug}>
            <span className="mono index-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="eyebrow">
                {project.category}
                {project.presentation === "summary" && " · Project summary"}
              </p>
              <h2>
                <Link href={`/projects/${project.slug}`}>
                  {project.title}
                  <span aria-hidden="true"> ↗</span>
                </Link>
              </h2>
              <p>{project.description}</p>
              {project.technologies.length > 0 && (
                <p className="tech-list">{project.technologies.join(" · ")}</p>
              )}
            </div>
            <span className="mono index-date">{duration(project)}</span>
          </article>
        ))}
      </div>
    </>
  );
}
