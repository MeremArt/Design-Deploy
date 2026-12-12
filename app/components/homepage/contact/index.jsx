import Link from "next/link";
import ContactForm from "./contact-form";

const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

function ContactSection() {
  return <section id="contact" className="section-shell contact"><div className="section-heading"><p className="kicker">Contact</p><h2>Let&apos;s build something that lasts.</h2><p>Tell us about your wedding, event, brand or product. We reply within two business days with next steps and a quote.</p>{bookingUrl && <a href={bookingUrl} target="_blank" rel="noreferrer" className="button button--secondary">Book a free 20-minute call</a>}</div><div className="contact__grid"><ContactForm /><aside><a href="mailto:ugofranklin22@gmail.com">ugofranklin22@gmail.com</a><a href="https://www.linkedin.com/in/franklin-ugo-23910916b/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/MeremArt" target="_blank" rel="noreferrer">GitHub</a><a href="https://meremlab.substack.com" target="_blank" rel="noreferrer">Substack</a><a href="https://www.youtube.com/channel/UCn79XFs0TL-DiSfL5Dhfzbw" target="_blank" rel="noreferrer">YouTube</a><a href="https://docs.google.com/document/d/1JlqDdlR2j-VKHTXGBuRAw13ozRNVYhugZOzd1PrMIdA/edit?usp=sharing" target="_blank" rel="noreferrer">Resume</a></aside></div></section>;
}

export default ContactSection;
