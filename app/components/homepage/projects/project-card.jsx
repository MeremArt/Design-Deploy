import Image from "next/image";
import Link from "next/link";
import { HiArrowUpRight, HiCodeBracket, HiRectangleStack } from "react-icons/hi2";

function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      {project.image ? <div className="project-card__visual project-card__visual--image"><Image src={project.image} alt={project.imageAlt || project.name} fill style={{ objectPosition: "center 35%" }} sizes="(max-width: 760px) 100vw, 600px" /></div> : <div className="project-card__visual" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><div /><div /><div /></div>}
      <div className="project-card__content">
        <p className="project-card__eyebrow">{project.eyebrow}</p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <div className="project-card__meta"><span>{project.architecture}</span><span className="status"><i />{project.status}</span></div>
        <ul>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="project-card__actions">
          <Link href={`/projects/${project.slug}`} className="text-link">Case study <HiArrowUpRight /></Link>
          <Link href={`/projects/${project.slug}#architecture`} className="text-link">Architecture <HiRectangleStack /></Link>
          {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-link text-link--muted">GitHub <HiCodeBracket /></a>}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
