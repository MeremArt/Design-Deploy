import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { HiArrowDownRight, HiArrowUpRight, HiOutlineEnvelope } from "react-icons/hi2";
import { SiSubstack } from "react-icons/si";

const credentials = [
  { title: "AWS Certified Solutions Architect – Associate", detail: "SAA-C03 · Score 790", featured: true },
  { title: "AWS Cloud Practitioner", detail: "Score 880" },
  { title: "Microsoft Certified: Azure AI Fundamentals" },
  { title: "AI Fluency for Educators", detail: "Anthropic" },
];

function HeroSection() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero__eyebrow"><span /> MeremLab · Engineering notes and systems</div>
      <div className="hero__grid">
        <div>
          <p className="kicker">Ugo Franklin</p>
          <h1>Cloud Engineer building reliable systems with calm, deliberate intent.</h1>
          <p className="hero__lede">AWS Certified Solutions Architect building cloud infrastructure, AI products, and self-hosted systems that are secure, resilient, and cost-aware.</p>
          <div className="hero__actions">
            <Link href="#projects" className="button button--primary">View projects <HiArrowDownRight /></Link>
            <a href="https://meremlab.substack.com" target="_blank" rel="noreferrer" className="button button--secondary">Read engineering journal <HiArrowUpRight /></a>
          </div>
          <div className="hero__socials" aria-label="Social links">
            <a href="https://github.com/MeremArt" target="_blank" rel="noreferrer" aria-label="GitHub"><BsGithub /></a>
            <a href="https://www.linkedin.com/in/chinemerem-ugo-23910916b/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BsLinkedin /></a>
            <a href="https://meremlab.substack.com" target="_blank" rel="noreferrer" aria-label="Substack"><SiSubstack /></a>
            <a href="mailto:ugofranklin22@gmail.com" aria-label="Email"><HiOutlineEnvelope /></a>
          </div>
        </div>
        <aside className="hero__manifesto" aria-label="Engineering focus">
          <p className="kicker">Current focus</p>
          <ul>
            <li><span>01</span> Cloud infrastructure</li>
            <li><span>02</span> Serverless systems</li>
            <li><span>03</span> Applied AI</li>
            <li><span>04</span> Self-hosting</li>
          </ul>
          <p className="hero__note">I document the decisions behind the work—not just the outcome.</p>
        </aside>
      </div>
      <div className="credentials" id="certifications">
        <div className="credentials__intro"><p className="kicker">Credentials</p><p>Verified learning that supports the work.</p></div>
        <div className="credentials__list">
          {credentials.map((credential) => <div className={`credential ${credential.featured ? "credential--featured" : ""}`} key={credential.title}><strong>{credential.title}</strong>{credential.detail && <span>{credential.detail}</span>}</div>)}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
