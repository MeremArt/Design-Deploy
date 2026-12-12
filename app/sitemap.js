import { projectsData } from "@/utils/data/projects-data";

const base = "https://meremlab.dev";

export default function sitemap() {
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    ...projectsData.map((project) => ({ url: `${base}/projects/${project.slug}`, changeFrequency: "yearly", priority: 0.7 })),
  ];
}
