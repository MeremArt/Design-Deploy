import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { HiArrowDownRight, HiArrowUpRight, HiOutlineEnvelope } from "react-icons/hi2";
import { SiSubstack } from "react-icons/si";
import { awards, trackRecord } from "@/utils/data/studio";
import FrameToSite from "./frame-to-site";

const credentials = [
  { title: "AWS Certified Solutions Architect – Associate", detail: "SAA-C03 · Score 790", featured: true },
  { title: "AWS Cloud Practitioner", detail: "Score 880" },
  { title: "Microsoft Certified: Azure AI Fundamentals" },
  { title: "AI Fluency for Educators", detail: "Anthropic" },
];

function HeroSection() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero__eyebrow"><span /> MeremLab · Photography, web & cloud studio · Canada</div>
      <div className="hero__grid">
        <div>
          <p className="kicker">Ugo Franklin</p>
          <h1>I shoot it, build where it lives, and keep it running.</h1>
          <p className="hero__lede">MeremLab is a one-person studio for weddings, events, brands and startups — photography, websites and AWS hosting, designed to work together. Run by Ugo Franklin, AWS Certified Solutions Architect and product engineer.</p>
          <div className="hero__actions">
            <Link href="#services" className="button button--primary">See services <HiArrowDownRight /></Link>
            <Link href="#contact" className="button button--secondary">Book a call <HiArrowUpRight /></Link>
          </div>
          <div className="hero__socials" aria-label="Social links">
            <a href="https://github.com/MeremArt" target="_blank" rel="noreferrer" aria-label="GitHub"><BsGithub /></a>
            <a href="https://www.linkedin.com/in/franklin-ugo-23910916b/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BsLinkedin /></a>
            <a href="https://meremlab.substack.com" target="_blank" rel="noreferrer" aria-label="Substack"><SiSubstack /></a>
            <a href="mailto:ugofranklin22@gmail.com" aria-label="Email"><HiOutlineEnvelope /></a>
          </div>
        </div>
        <FrameToSite />
      </div>
      <div className="track-record">{trackRecord.map((item) => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
      <div className="credentials" id="certifications">
        <div className="credentials__intro"><p className="kicker">Credentials</p><p>Certifications and recognition behind the work.</p></div>
        <div className="credentials__list">
          {[...credentials, ...awards].map((credential) => <div className={`credential ${credential.featured ? "credential--featured" : ""}`} key={credential.title}><strong>{credential.title}</strong>{credential.detail && <span>{credential.detail}</span>}</div>)}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
