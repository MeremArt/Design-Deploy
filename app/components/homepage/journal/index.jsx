import { HiArrowUpRight } from "react-icons/hi2";

const entries = [
  { type: "Architecture note", title: "Designing a serverless image pipeline for low operational cost", description: "How access verification, object storage, and event-driven processing shape a dependable self-service workflow." },
  { type: "Systems diary", title: "Operating a homelab as an engineering practice", description: "What Docker, local DNS, self-hosted storage, and local models teach you about reliable systems." },
  { type: "Product engineering", title: "Building Clarity AI in public", description: "An ongoing record of product decisions, AI integration, beta feedback, and the systems beneath the interface." },
];

function Journal() {
  return <section id="journal" className="section-shell journal"><div className="section-heading section-heading--row"><div><p className="kicker">Engineering Journal</p><h2>Writing is part of the engineering.</h2></div><p>Case studies, architecture notes, and operating lessons published on Substack.</p></div><div className="journal__grid">{entries.map((entry, index) => <a href="https://www.linkedin.com/pulse/from-data-pipeline-experiment-free-serverless-saas-chinemerem-ugo-3clpf/?trackingId=f%2BxfVopamzFuuxprMmiprA%3D%3D" target="_blank" rel="noreferrer" className="journal-card" key={entry.title}><span>0{index + 1} · {entry.type}</span><h3>{entry.title}</h3><p>{entry.description}</p><b>Read note <HiArrowUpRight /></b></a>)}</div></section>;
}

export default Journal;
