import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { HiArrowDownRight, HiArrowUpRight, HiOutlineEnvelope } from "react-icons/hi2";
import { SiSubstack, SiYoutube } from "react-icons/si";
import { awards, trackRecord } from "@/utils/data/studio";
import FrameToSite from "./frame-to-site";

const credentials = [
  { title: "AWS Certified Solutions Architect, Associate", detail: "SAA-C03 · Score 790", featured: true },
  { title: "AWS Cloud Practitioner", detail: "Score 880" },
  { title: "Microsoft Certified: Azure AI Fundamentals" },
  { title: "AI Fluency for Educators", detail: "Anthropic" },
];

const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

function HeroSection() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero__eyebrow"><span /> MeremLab · Photography, web & cloud studio · Canada</div>
      <div className="hero__grid">
        <div>
          <p className="kicker">Ugo Franklin</p>
          <h1>Make your brand impossible to scroll past.</h1>
          <p className="hero__lede">We create the visuals people notice, the digital experiences they remember, and the technology that keeps it all running.</p>
          <p className="hero__sub">Branding, photography, film and web &amp; app development for ambitious businesses and unforgettable events.</p>
          <ul className="hero__pillars">{["Branding", "Photography & Film", "Web Development", "Cloud & Infrastructure"].map((pillar) => <li key={pillar}>{pillar}</li>)}</ul>
          <div className="hero__actions">
            <Link href="#services" className="button button--primary">See services <HiArrowDownRight /></Link>
            {bookingUrl ? <a href={bookingUrl} target="_blank" rel="noreferrer" className="button button--secondary">Book a call <HiArrowUpRight /></a> : <Link href="#contact" className="button button--secondary">Book a call <HiArrowUpRight /></Link>}
          </div>
          <div className="hero__socials" aria-label="Social links">
            <a href="https://github.com/MeremArt" target="_blank" rel="noreferrer" aria-label="GitHub"><BsGithub /></a>
            <a href="https://www.linkedin.com/in/franklin-ugo-23910916b/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BsLinkedin /></a>
            <a href="https://meremlab.substack.com" target="_blank" rel="noreferrer" aria-label="Substack"><SiSubstack /></a>
            <a href="https://www.youtube.com/channel/UCn79XFs0TL-DiSfL5Dhfzbw" target="_blank" rel="noreferrer" aria-label="YouTube"><SiYoutube /></a>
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
