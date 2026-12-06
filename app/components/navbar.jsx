import Link from "next/link";
import ThemeToggle from "./theme-toggle";

const links = [
  ["Services", "/#services"], ["Work", "/#projects"], ["Photography", "/#photography"], ["About", "/#about"], ["Journal", "/#journal"], ["Contact", "/#contact"],
];

function Navbar() {
  return <nav className="site-nav"><Link href="/" className="site-nav__brand">merem<span>lab</span></Link><div className="site-nav__links">{links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</div><ThemeToggle /></nav>;
}

export default Navbar;
