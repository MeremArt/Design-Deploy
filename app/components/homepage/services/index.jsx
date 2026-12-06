import { HiArrowUpRight, HiCheck } from "react-icons/hi2";
import { process, services } from "@/utils/data/studio";

function Services() {
  return (
    <section id="services" className="section-shell">
      <div className="section-heading section-heading--row">
        <div>
          <p className="kicker">Services</p>
          <h2>I shoot it, build where it lives, and keep it running.</h2>
        </div>
        <p>Photography, websites and cloud hosting from one studio — so the pictures, the site and the infrastructure actually fit together.</p>
      </div>
      <div className="process">
        {process.map((item) => <div className="process__step" key={item.step}><span>{item.step}</span><h3>{item.title}</h3><p>{item.text}</p></div>)}
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <article key={service.id} className={`service-card ${service.featured ? "service-card--featured" : ""}`}>
            <p className="project-card__eyebrow">{service.tag}</p>
            <h3>{service.name}</h3>
            <p className="service-card__summary">{service.summary}</p>
            <ul>{service.includes.map((item) => <li key={item}><HiCheck /> {item}</li>)}</ul>
            <div className="service-card__price"><strong>{service.price}</strong>{service.recurring && <span>{service.recurring}</span>}</div>
            <a href="#contact" className="text-link">Get a quote <HiArrowUpRight /></a>
          </article>
        ))}
      </div>
      <p className="services-note">Prices in CAD. Serving clients across Canada, with work in Nigeria on request.</p>
    </section>
  );
}

export default Services;
