export const categories = [
  "All",
  "Web Development",
  "Machine Learning",
  "Computer Vision",
  "Systems Programming",
  "Other",
] as const;

export function dateLabel(date: string) {
  const [year, month] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1)));
}

export function duration(project: { start: string; end: string }) {
  return `${dateLabel(project.start)} – ${dateLabel(project.end)}`;
}
