import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projectsData } from "@/utils/data/projects-data";
import { HiArrowLeft, HiArrowUpRight, HiCodeBracket, HiRectangleStack } from "react-icons/hi2";

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);
  return project ? { title: `${project.name} — MeremLab`, description: project.summary } : {};
}

function ProjectPage({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  return <article className="case-study section-shell">
    <Link href="/#projects" className="back-link"><HiArrowLeft /> Selected work</Link>
    <header className="case-study__hero"><p className="kicker">{project.eyebrow}</p><h1>{project.name}</h1><p>{project.summary}</p><div className="case-study__actions"><a href={project.caseStudy} target="_blank" rel="noreferrer" className="button button--primary">Read engineering journal <HiArrowUpRight /></a>{project.github && <a href={project.github} target="_blank" rel="noreferrer" className="button button--secondary">View source <HiCodeBracket /></a>}</div></header>
    <div className="case-study__visual">{project.image ? <><span>The piece</span><Image src={project.image} alt={project.name} width={1179} height={666} style={{ width: "100%", height: "auto", marginTop: 16, borderRadius: 8 }} /></> : <><span>System overview</span><div className="architecture-flow"><b>Input</b><i /><b>Event</b><i /><b>Processing</b><i /><b>Outcome</b></div></>}</div>
    <div className="case-study__grid"><section><p className="kicker">Overview</p><h2>The problem</h2><p>{project.problem}</p></section><section id="architecture"><p className="kicker">Architecture</p><h2>{project.architecture}</h2><p>This page is the project’s living design document: the context, key system flows, trade-offs, and follow-up work belong here alongside the implementation.</p></section><section><p className="kicker">Infrastructure</p><h2>Technology choices</h2><div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></section><section><p className="kicker">Engineering notes</p><h2>What I am optimizing for</h2><ul className="case-study__list">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></section></div>
    <section className="case-study__next"><HiRectangleStack /><div><p className="kicker">The full story</p><h2>Architecture decisions, challenges, and lessons belong in the journal.</h2></div><a href={project.caseStudy} target="_blank" rel="noreferrer" className="text-link">Read the write-up <HiArrowUpRight /></a></section>
  </article>;
}

export default ProjectPage;
