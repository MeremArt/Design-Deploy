import Link from "next/link";

function Footer() {
  return <footer className="site-footer"><div><p className="site-footer__mark">merem<span>lab</span></p><p>Cloud infrastructure, product engineering, and the notes behind the work.</p></div><div className="site-footer__links"><a href="https://github.com/MeremArt" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/chinemerem-ugo-23910916b/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://meremlab.substack.com" target="_blank" rel="noreferrer">Substack</a><Link href="/#contact">Contact</Link></div><p className="site-footer__copyright">© {new Date().getFullYear()} Ugo Franklin</p></footer>;
}

export default Footer;
