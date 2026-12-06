import { projectsData } from "@/utils/data/projects-data";
import ProjectCard from "./project-card";

function Projects() {
  return <section id="projects" className="section-shell"><div className="section-heading section-heading--row"><div><p className="kicker">Selected work</p><h2>Startups and products I&apos;ve built and shipped.</h2></div><p>The same engineering behind every client site: real products, real users, documented as they evolve.</p></div><div className="projects-grid">{projectsData.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div></section>;
}

export default Projects;
