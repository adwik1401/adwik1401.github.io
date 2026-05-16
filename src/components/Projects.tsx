import { useEffect, useRef } from 'react';
import { projects } from '../data/projects';
import type { Category } from '../data/projects';
import './Projects.css';

const CATEGORY_STYLE: Record<Category, { color: string; border: string }> = {
  AI:           { color: '#39d353', border: 'rgba(57, 211, 83, 0.25)' },
  'Full-Stack': { color: '#58a6ff', border: 'rgba(88, 166, 255, 0.25)' },
  Automation:   { color: '#f0883e', border: 'rgba(240, 136, 62, 0.25)' },
};

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.08 }
    );

    const cards = sectionRef.current?.querySelectorAll('.fade-in') ?? [];
    cards.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="container">
        <p className="section-label">// projects</p>
        <h2 className="section-title">Things I've built</h2>
        <div className="projects-grid">
          {projects.map((project, i) => {
            const style = CATEGORY_STYLE[project.category];
            return (
              <article
                key={project.name}
                className="project-card fade-in"
                style={{ transitionDelay: `${i * 75}ms` }}
              >
                <div className="card-header">
                  <span
                    className="card-category"
                    style={{ color: style.color, borderColor: style.border }}
                  >
                    {project.category}
                  </span>
                </div>
                <h3 className="card-name">{project.name}</h3>
                <p className="card-tagline">{project.tagline}</p>
                <p className="card-desc">{project.description}</p>
                <div className="card-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
