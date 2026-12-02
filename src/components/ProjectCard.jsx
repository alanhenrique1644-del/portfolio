'use client';
import Link from 'next/link';
import SpecularButton from './SpecularButton';
import './ProjectCard.css';

export default function ProjectCard({ project, priority = false }) {
  return <SpecularButton as={Link} href={`/projects/${project.slug}`} className="work-card" aria-label={`Ver projeto ${project.title}`} radius={14} tint="#100b17" tintOpacity={1} lineColor="#f90000" baseColor="#89229c" intensity={1.3} idleIntensity={0.5} thickness={1.1} glow={0.55} speed={0.22} autoAnimate followMouse>
    <span className="work-card__image"><img src={project.image} alt={`Página inicial de ${project.title}`} width={1348} height={926} loading={priority ? 'eager' : 'lazy'} /></span>
    <span className="work-card__caption">{project.logo && <img src={project.logo} alt="" className="work-card__logo" width={36} height={36} />}<span className="work-card__name">{project.title}</span></span>
  </SpecularButton>;
}
