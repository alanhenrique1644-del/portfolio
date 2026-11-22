'use client';

import ChromaGrid from '@/components/ChromaGrid';
import './Skills.css';

const SKILLS = [
  { title: 'HTML', icon: 'html', subtitle: 'Semantic structure', accent: '#e44d26' },
  { title: 'CSS', icon: 'css', subtitle: 'Layouts and styling', accent: '#1572b6' },
  { title: 'JavaScript', icon: 'js', subtitle: 'Logic and interactions', accent: '#f0db4f' },
  { title: 'React', icon: 'react', subtitle: 'Components and interfaces', accent: '#61dafb' },
  { title: 'Next.js', icon: 'next', subtitle: 'Routing and rendering', accent: '#ffffff' },
  { title: 'Tailwind CSS', icon: 'tailwind', subtitle: 'Responsive styling', accent: '#38bdf8' },
  { title: 'Bootstrap', icon: 'bootstrap', subtitle: 'Layouts and components', accent: '#7952b3' },
  { title: 'Git', icon: 'git', subtitle: 'Version control', accent: '#f34f29' },
  { title: 'GitHub', icon: 'github', subtitle: 'Code and collaboration', accent: '#c6acff' },
  { title: 'Vercel', icon: 'vercel', subtitle: 'Deployment and hosting', accent: '#ffffff' },
].map(({ icon, ...skill }) => ({
  ...skill,
  image: `/skills/${icon}.svg`,
  alt: '',
}));

export default function Skills() {
  const focusTouchCard = event => {
    if (event.pointerType !== 'touch') return;
    event.target.closest('.chroma-card')?.focus({ preventScroll: true });
  };

  return (
    <div
      className="pf-skills-reveal pf-section-item"
      role="group"
      aria-label="Technologies and tools"
      onPointerDown={focusTouchCard}
    >
      <ChromaGrid
        className="pf-skills-chroma"
        items={SKILLS}
        columns={5}
        radius={150}
        softness={0.75}
        damping={0.35}
        fadeOut={0.6}
        dim={0}
        glow={0}
        borderGlow={0}
        aspectRatio="1 / 1"
        cardRadius={4}
      />
    </div>
  );
}
