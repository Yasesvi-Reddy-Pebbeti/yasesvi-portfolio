export type Category =
  | "Web Development"
  | "Machine Learning"
  | "Computer Vision"
  | "Systems Programming"
  | "Other";
export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  start: string;
  end: string;
  category: string;
  categories: Category[];
  technologies: string[];
  description: string;
  details: string[];
  contribution?: string;
  outcomes: string[];
  limitations: string[];
  resumeSummary?: string;
  presentation?: "summary";
  visual?: "tenant" | "nutrition" | "sorting" | "plant";
  githubUrl?: string;
  liveUrl?: string;
  publicationUrl?: string;
  images?: string[];
}
export type ProjectSummary = Pick<
  Project,
  | "slug"
  | "title"
  | "start"
  | "end"
  | "category"
  | "categories"
  | "technologies"
  | "description"
  | "presentation"
>;
