import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { getProjectBySlug, projectsData } from "@/utils/data/projects-data";
import { HiArrowLeft, HiArrowUpRight, HiCodeBracket, HiRectangleStack } from "react-icons/hi2";

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: `${project.name} case study`,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: `${project.name} case study | MeremLab`, description: project.summary, ...(project.image ? { images: [project.image] } : {}) },
  };
}

async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <article className="case-study section-shell">
    <Link href="/#projects" className="back-link"><HiArrowLeft /> Selected work</Link>
    <header className="case-study__hero"><p className="kicker">{project.eyebrow}</p><h1>{project.name}</h1><p>{project.summary}</p><div className="case-study__actions">{project.caseStudy ? <a href={project.caseStudy} target="_blank" rel="noreferrer" className="button button--primary">Read the write-up <HiArrowUpRight /></a> : <Link href="/#contact" className="button button--primary">Start a similar project <HiArrowUpRight /></Link>}{project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="button button--secondary">Live demo <HiArrowUpRight /></a>}{project.github && <a href={project.github} target="_blank" rel="noreferrer" className="button button--secondary">View source <HiCodeBracket /></a>}</div></header>
    <div className="case-study__visual">{project.image ? <><span>{project.imageSize ? "The moment" : "The piece"}</span><Image src={project.image} alt={project.imageAlt || project.name} width={project.imageSize?.[0] || 1179} height={project.imageSize?.[1] || 666} sizes="(max-width: 760px) 100vw, 1100px" style={{ width: "100%", maxWidth: project.imageSize ? 640 : "none", height: "auto", margin: "16px auto 0", display: "block", borderRadius: 8 }} /></> : <><span>Architecture</span><div className="architecture-flow">{(project.flow || ["Input", "Event", "Processing", "Outcome"]).map((step, i) => <Fragment key={step}>{i > 0 && <i />}<b>{step}</b></Fragment>)}</div></>}</div>
    <div className="case-study__grid"><section><p className="kicker">Overview</p><h2>The problem</h2><p>{project.problem}</p></section><section id="architecture"><p className="kicker">What I built</p><h2>{project.architecture}</h2><p>{project.built}</p></section><section><p className="kicker">Tools</p><h2>Stack</h2><div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></section><section><p className="kicker">Results</p><h2>What it achieved</h2><ul className="case-study__list">{(project.results || project.highlights).map((item) => <li key={item}>{item}</li>)}</ul></section></div>
    <section className="case-study__next"><HiRectangleStack /><div><p className="kicker">Work with MeremLab</p><h2>Need something like this built, shot, or hosted?</h2></div><Link href="/#contact" className="text-link">Get a quote <HiArrowUpRight /></Link></section>
  </article>;
}

export default ProjectPage;
