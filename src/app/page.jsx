'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import HoloCard from './HoloCard';
import Badge from './Badge';
import Skills from './Skills';
import SkillsBackground from './SkillsBackground';
import ScrollReveal from './ScrollReveal';
import SpotlightCard from './SpotlightCard';
import HexagonalVaultBackground from './HexagonalVaultBackground';
import { CardHeader, CardTitle, CardDescription } from './Card';
import './portfolio.css';

// Substitua pelos endereços completos dos seus perfis.
const GITHUB_URL = '';
const LINKEDIN_URL = '';
const TITLE = 'Welcome to my portfolio website';

// AJUSTES VISUAIS — altere os valores abaixo.
const VISUAL = {
  cropTop: 0.12,          // corta 12% do topo da foto (0 a 0.8)
  rainbowIntensity: 0.1,   // intensidade do arco-íris (0 a 1)
  cardRadius: 10,          // arredondamento da borda, em pixels
  typingMs: 60,          // tempo por letra: menor = mais rápido
  transitionMs: 650,     // duração da saída da introdução
  fadeInMs: 2000,        // duração da entrada de cada elemento
};


// Altere os títulos, descrições, imagens e links dos projetos aqui.
const PROJECTS = [
  { title: 'ManutControl', slug: 'manutcontrol', image: '/project-manutcontrol.svg', category: 'Dashboard', description: 'An interface for organizing maintenance orders, equipment and daily activities.', tags: ['Next.js', 'Tailwind CSS'] },
  { title: 'Turno', slug: 'turno', image: '/project-turno.svg', category: 'Web application', description: 'A task organizer focused on clear reading, simple actions and a comfortable night theme.', tags: ['React', 'JavaScript'] },
  { title: 'Portfolio', slug: 'portfolio', image: '/project-portfolio.svg', category: 'Personal website', description: 'My space on the web: interactive interfaces, motion and a little personality.', tags: ['Next.js', 'Three.js'] },
];

function Icon({ name, size = 22 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'code') return <svg {...common}><path d="m8 5-6 7 6 7M16 5l6 7-6 7M14 3l-4 18" /></svg>;
  if (name === 'globe') return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>;
  if (name === 'screen') return <svg {...common}><rect x="2" y="4" width="20" height="14" rx="1"/><path d="M8 22h8M12 18v4M2 15h20"/></svg>;
  if (name === 'git') return <svg {...common}><path d="m12 2 10 10-10 10L2 12 12 2Z"/><circle cx="10" cy="8" r="1.2"/><circle cx="15" cy="13" r="1.2"/><circle cx="10" cy="16" r="1.2"/><path d="M10 9.2v5.6M11 9l3 3"/></svg>;
  if (name === 'github') return <svg {...common} fill="currentColor" stroke="none" viewBox="0 0 24 24"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.75-1.31-3.75-1.31-.5-1.29-1.23-1.63-1.23-1.63-1-.69.08-.68.08-.68 1.1.08 1.68 1.13 1.68 1.13.99 1.69 2.6 1.2 3.24.92.1-.72.39-1.2.7-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.14-2.98-.12-.28-.5-1.42.1-2.94 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.11-1.43 3.04-1.14 3.04-1.14.6 1.52.22 2.66.11 2.94.71.78 1.14 1.77 1.14 2.97 0 4.28-2.61 5.22-5.1 5.5.4.35.75 1.02.75 2.06V22c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z"/></svg>;
  return <svg {...common} fill="currentColor" stroke="none"><path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9ZM9.4 9h3.7v1.7h.1a4.1 4.1 0 0 1 3.7-2c4 0 4.7 2.6 4.7 6V21h-3.9v-5.6c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H9.4V9Z"/></svg>;
}

function Social({ href, name, children }) {
  if (!href) return <span className="pf-social pf-social--disabled" aria-label={`${name}: link não configurado`} title={`Adicione seu link do ${name} em page.jsx`}><Icon name={name} size={20}/><span>{children}</span></span>;
  return <a className="pf-social" href={href} target="_blank" rel="noopener noreferrer"><Icon name={name} size={20}/><span>{children}</span><span aria-hidden="true">↗</span></a>;
}

export default function Home() {
  const [letters, setLetters] = useState(1);
  const [phase, setPhase] = useState('intro');
  const timers = useRef([]);
  const [badgeActive, setBadgeActive] = useState(false);
  const showBadge = useCallback(() => setBadgeActive(true), []);
  const skipIntro = () => {
    timers.current.forEach(id => { window.clearInterval(id); window.clearTimeout(id); });
    timers.current = [];
    setPhase('ready');
  };
  useEffect(() => {
    // A introdução foi solicitada explicitamente, inclusive com movimento reduzido ativo.
    const typeMs = VISUAL.typingMs;
    let n = 1;
    const typing = window.setInterval(() => {
      n++;
      setLetters(n);
      if (n >= TITLE.length) window.clearInterval(typing);
    }, typeMs);
    const typedAt = (TITLE.length - 1) * typeMs;
    const exit = window.setTimeout(() => setPhase('exit'), typedAt + 400);
    const done = window.setTimeout(() => setPhase('ready'), typedAt + 400 + VISUAL.transitionMs);
    timers.current = [typing, exit, done];
    return () => {
      timers.current.forEach(id => { window.clearInterval(id); window.clearTimeout(id); });
      timers.current = [];
    };
  }, []);
  return <main className={`portfolio ${phase !== 'intro' ? 'portfolio--ready' : ''}`} style={{ '--pf-transition-ms': `${VISUAL.transitionMs}ms`, '--pf-fade-ms': `${VISUAL.fadeInMs}ms` }}>
    {phase !== 'ready' && <section className={`pf-intro ${phase === 'exit' ? 'pf-intro--exit' : ''}`} aria-label="Welcome to my portfolio website">
      <div className="pf-intro-icons" aria-hidden="true"><Icon name="code"/><Icon name="globe"/><Icon name="screen"/><Icon name="git"/></div>
      <p className="pf-intro-title" aria-hidden="true">{TITLE.slice(0, letters)}<span className="pf-cursor">|</span></p>
      <span className="pf-intro-pill"><Icon name="globe" size={15}/> PORTFOLIO / 2026</span>
      <button className="pf-skip" onClick={skipIntro}>Skip intro <span aria-hidden="true">↗</span></button>
    </section>}
    <div className="pf-backdrop" aria-hidden="true"><div className="pf-vault"/><div className="pf-glow"/></div>
    <div className="pf-shell">
      <section className="pf-hero" aria-label="Apresentação">
        <div className="pf-copy">
          <div className="pf-eyebrow pf-appear pf-delay-2"><span className="pf-line"/> HELLO, I'M ALAN</div>
          <h1 className="pf-title pf-appear pf-delay-3">Developer<span>Frontend<span className="pf-period">.</span></span></h1>
          <p className="pf-description pf-appear pf-delay-4">I’m a junior front-end developer who builds modern, accessible, and responsive interfaces with a focus on performance and user experience. I’m looking for an opportunity to apply my skills, contribute to projects, and grow professionally.</p>
          <div className="pf-tech pf-appear pf-delay-5"><span>React.js</span><span>Next.js</span></div>
          <div className="pf-socials pf-appear pf-delay-6"><Social name="linkedin" href={LINKEDIN_URL}>LinkedIn</Social><Social name="github" href={GITHUB_URL}>GitHub</Social></div>
        </div>
        <div className="pf-portrait-wrap pf-appear pf-delay-4"><div className="pf-portrait-glow"/><HoloCard image="/alan.png" alt="Foto de Alan Freitas" preset="rainbow" foilColor="#ff0000" intensity={VISUAL.rainbowIntensity} edgeSparkle={0.8} frame={0} glare={0.25} tiltMax={20} hoverScale={1} radius={VISUAL.cardRadius} cropTop={VISUAL.cropTop} width={340} respectReducedMotion={false} idle shadow /><div className="pf-card-footer"><span>ALAN FREITAS</span><span>FRONT-END / BR</span></div></div>
      </section>
      <ScrollReveal id="skills">
        <SkillsBackground />
        <div className="pf-section-heading pf-section-item"><span className="pf-section-index">TOOLS I WORK WITH / 01</span><h2>Skills<span>.</span></h2><p>The technologies I use to turn ideas into interfaces.</p></div>
        <Skills />
      </ScrollReveal>
      <ScrollReveal id="projects">
        <HexagonalVaultBackground />
        <div className="pf-section-heading pf-section-item"><span className="pf-section-index">SELECTED WORK / 02</span><h2>Projects<span>.</span></h2><p>A selection of things I’m building for the web.</p></div>
        <div className="pf-projects-grid">
          {PROJECTS.map((project, index) => <a className="pf-project-link pf-section-item" style={{ '--item-delay': `${220 + index * 150}ms` }} key={project.slug} href={`/projects/${project.slug}`} aria-label={`View ${project.title}`}>
            <SpotlightCard className="pf-project-card"><div className="pf-project-image"><img src={project.image} alt={`Concept illustration for ${project.title}`} /><span className="pf-project-open" aria-hidden="true">↗</span></div>
              <CardHeader className="pf-project-copy"><span className="pf-project-category">{project.category}</span><CardTitle>{project.title}</CardTitle><CardDescription>{project.description}</CardDescription><div className="pf-project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></CardHeader>
            </SpotlightCard>
          </a>)}
        </div>
      </ScrollReveal>
      <ScrollReveal id="about" onReveal={showBadge}>
        <div className="pf-about-grid">
          <div className="pf-about-copy"><div className="pf-section-heading pf-section-item"><span className="pf-section-index">A LITTLE MORE / 03</span><h2>About me<span>.</span></h2></div>
            <p className="pf-about-lead pf-section-item" style={{ '--item-delay': '180ms' }}>Learning, building<br />and getting better<span>.</span></p>
            <p className="pf-section-item" style={{ '--item-delay': '320ms' }}>I’m Alan Freitas, a junior front-end developer. I enjoy turning ideas into interfaces that feel clear, responsive and easy to use.</p>
            <p className="pf-section-item" style={{ '--item-delay': '430ms' }}>My studies focus on HTML, CSS, JavaScript, React and Next.js. Through personal projects, I practice accessibility, API integration and the details that make a good user experience.</p>
            <div className="pf-about-skills pf-section-item" style={{ '--item-delay': '540ms' }}><span>HTML & CSS</span><span>JavaScript</span><span>React</span><span>Next.js</span><span>Git & GitHub</span></div>
          </div>
          <div className="pf-about-badge pf-section-item" style={{ '--item-delay': '300ms' }}><Badge active={badgeActive} /><p className="pf-badge-hint">Drag to move · Click to flip</p></div>
        </div>
      </ScrollReveal>
      <footer className="pf-footer"><span>ALAN FREITAS</span><span>PORTFOLIO © 2026</span></footer>
    </div>
  </main>;
}
