function AboutSection() {
  return (
    <section id="about" className="section-shell about">
      <div className="section-heading"><p className="kicker">About</p><h2>Infrastructure is a product—and reliability is a user experience.</h2></div>
      <div className="about__copy">
        <p>I am a cloud engineer focused on designing systems that remain understandable, observable, and dependable as they grow. My work moves between AWS serverless architecture, product engineering, and the operational details that make software trustworthy.</p>
        <p>MeremLab is where I operate a Raspberry Pi and Linux homelab with Docker, Nextcloud, Pi-hole, and Ollama. It is a practical environment for testing self-hosted services, local LLM workflows, and the decisions that do not show up in a demo.</p>
        <p>I am also building Clarity and teaching programming at Black Boys Code. Both keep me close to the same question: how do we make complex systems more useful, more legible, and more humane?</p>
      </div>
    </section>
  );
}

export default AboutSection;
