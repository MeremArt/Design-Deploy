import { projectsData } from "@/utils/data/projects-data";
import ProjectCard from "./project-card";

function Projects() {
  return <section id="projects" className="section-shell"><div className="section-heading section-heading--row"><div><p className="kicker">Selected work</p><h2>Products and systems with a story behind them.</h2></div><p>Each project begins with a real constraint, carries an architectural point of view, and is documented as it evolves.</p></div><div className="projects-grid">{projectsData.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div></section>;
}

export default Projects;
