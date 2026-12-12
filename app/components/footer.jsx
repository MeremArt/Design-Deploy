import Link from "next/link";

function Footer() {
  return <footer className="site-footer"><div><p className="site-footer__mark">merem<span>lab</span></p><p>Photography, websites and cloud hosting. One studio, based in Canada.</p></div><div className="site-footer__links"><a href="https://github.com/MeremArt" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/franklin-ugo-23910916b/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://meremlab.substack.com" target="_blank" rel="noreferrer">Substack</a><a href="https://www.youtube.com/channel/UCn79XFs0TL-DiSfL5Dhfzbw" target="_blank" rel="noreferrer">YouTube</a><Link href="/#contact">Contact</Link></div><p className="site-footer__copyright">© {new Date().getFullYear()} Ugo Franklin</p></footer>;
}

export default Footer;
