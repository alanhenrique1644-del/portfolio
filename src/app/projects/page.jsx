import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PROJECTS } from '@/lib/projects';
import ProjectCard from '@/components/ProjectCard';
import ProjectsBackground from './ProjectsBackground';
import './projects.css';
export const metadata = { title: 'Todos os projetos · Alan Freitas', description: 'Projetos de desenvolvimento web de Alan Freitas.' };
export default function ProjectsPage() {
  return <main className="projects-page"><ProjectsBackground /><div className="projects-shell">
    <nav aria-label="Navegação dos projetos"><Link href="/#projects" className="projects-back"><ArrowLeft size={19} aria-hidden="true" />Voltar ao portfólio</Link></nav>
    <h1>Todos os projetos</h1>
    <div className="projects-grid">{PROJECTS.map((project, index) => <ProjectCard project={project} key={project.slug} priority={index < 3} />)}</div>
  </div></main>;
}
