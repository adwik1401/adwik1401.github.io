import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-content">
        <p className="hero-prompt" aria-hidden="true">
          <span className="prompt-chevron">❯</span>
          <span className="prompt-path">adwik@portfolio:~$</span>
          <span className="prompt-cursor" />
        </p>
        <h1 className="hero-name">Adwik Verma</h1>
        <h2 className="hero-title">
          AI Product Builder<span className="hero-accent">.</span>
        </h2>
        <p className="hero-bio">
          I build AI-powered products end-to-end — RAG pipelines, WhatsApp bots,
          real-time web apps, and production SaaS tools.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            View Projects
            <span className="btn-arrow">↓</span>
          </a>
          <a href="#contact" className="btn btn-ghost">Get in touch</a>
        </div>
      </div>
    </section>
  );
}
