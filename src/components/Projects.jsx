import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const categories = ['All', ...new Set(resumeData.projects.map(project => project.category))];

export default function Projects() {
  const [category, setCategory] = useState('All');
  const projects = resumeData.projects.filter(project => category === 'All' || project.category === category);

  return (
    <section className="work-section" id="projects">
      <div className="shell section">
        <div className="section-heading">
          <h2>Selected work</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>
        <div className="project-grid">
          {projects.map(project => {
            return (
              <article className="project" key={project.id}>
                {project.image && (
                  <img className="project-image" src={import.meta.env.BASE_URL + project.image.slice(1)} alt={project.imageAlt ?? ''} loading="lazy" />
                )}
                <div className="project-content">
                  <p className="eyebrow">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="tags">{project.technologies.map(tool => <li key={tool}>{tool}</li>)}</ul>
                  <div className="project-links">
                    {project.live && <a className="button primary" href={project.live} target="_blank" rel="noreferrer" aria-label={`Live demo for ${project.title} (opens in a new tab)`}>Live demo <ArrowUpRight size={16} /></a>}
                    {project.github && <a className="button outline" href={project.github} target="_blank" rel="noreferrer" aria-label={`Source code for ${project.title} (opens in a new tab)`}>Source code <ArrowUpRight size={16} /></a>}
                  </div>
                  {project.features && <details><summary>Project details</summary><p>{project.contribution}</p><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></details>}
                  {project.access && <details className="project-access"><summary>Demo access</summary><p>{project.access}</p><code>{project.password}</code></details>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
