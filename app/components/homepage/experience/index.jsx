import { experiences } from "@/utils/data/experience";

function Experience() {
  return <section id="experience" className="section-shell"><div className="section-heading"><p className="kicker">Experience</p><h2>From design to code to cloud — startups I&apos;ve helped build.</h2></div><div className="timeline">{experiences.map((experience) => <article className="timeline__item" key={experience.id}><p>{experience.duration}</p><div><h3>{experience.title}</h3><strong>{experience.company}</strong><p>{experience.description}</p></div></article>)}</div></section>;
}

export default Experience;
