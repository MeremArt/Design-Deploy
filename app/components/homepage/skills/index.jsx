import { skillGroups } from "@/utils/data/skills";

function Skills() {
  return <section id="skills" className="section-shell"><div className="section-heading"><p className="kicker">Capabilities</p><h2>Cloud first by design.</h2><p>I choose tools for operational clarity, not novelty.</p></div><div className="skill-groups">{skillGroups.map((group) => <article className="skill-group" key={group.title}><h3>{group.title}</h3><div>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div></section>;
}

export default Skills;
