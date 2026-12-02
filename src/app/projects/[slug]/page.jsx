import Link from 'next/link';
import LanguageBreakdown from '@/components/LanguageBreakdown';
import { notFound } from 'next/navigation';
import { PROJECTS } from '@/lib/projects';
import ProjectBackground from '../ProjectBackground';
import './project.css';

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find(item => item.slug === slug);
  if (!project) return {};
  return { title: `${project.title} · Alan Freitas`, description: project.description };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find(item => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="project-page">
      <ProjectBackground />
      <div className="project-shell">
        <nav className="project-nav" aria-label="Project navigation">
          <Link href="/projects" className="project-back">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m10 5-7 7 7 7M3 12h18" /></svg>
            Todos os projetos
          </Link>
        </nav>

        <div className="project-hero">
          <section className="project-story" aria-labelledby="project-title">
            <h1 id="project-title">{project.title}</h1>
            <div className="project-description">
              <p>{project.overview}</p>
              <div className="project-tools">
                <h2>Ferramentas</h2>
                <ul>{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
              </div>
              <LanguageBreakdown languages={project.languages} />
              {project.note && <p className="project-note">{project.note}</p>}
            </div>
          </section>

          <section className="project-showcase" aria-label={`${project.title} preview and links`}>
            <img className="project-cover" src={project.image} alt={`${project.title} — página inicial`} width={1200} height={750} fetchPriority="high" />
            <div className="project-identity">
              <div className="project-brand">
                {project.logo && <img className="project-logo" src={project.logo} alt="" width={48} height={48} />}
                <h2>{project.title}</h2>
              </div>
              <div className="project-actions">
                {project.siteUrl && <a href={project.siteUrl} target="_blank" rel="noopener noreferrer" className="project-visit">Visitar site</a>}
                {project.repositoryUrl && <a className="project-source" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">Ver código</a>}
              </div>
            </div>
          </section>
        </div>

        {project.gallery.length > 0 && (
          <section className="project-gallery" aria-labelledby="gallery-title">
            <h2 id="gallery-title">Galeria</h2>
            <div className="project-gallery-grid">
              {project.gallery.map(image => (
                <figure key={image.src}>
                  <img src={image.src} alt={image.title} width={1200} height={750} loading="lazy" />
                  <figcaption>{image.title}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
