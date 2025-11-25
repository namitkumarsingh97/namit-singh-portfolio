import type { Project } from "../types/content";

export const projectCtaLabel = (project: Project) =>
  project.live ? "Live & observable" : "Code available on GitHub";
