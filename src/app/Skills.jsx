'use client';
import { useEffect, useRef } from 'react';

// SVGs locais: Devicon v2.17.0. A ordem pode ser alterada aqui.
const SKILLS = [
  { name: 'HTML', icon: '/skills/html.svg' },
  { name: 'CSS', icon: '/skills/css.svg' },
  { name: 'JavaScript', icon: '/skills/js.svg' },
  { name: 'React', icon: '/skills/react.svg' },
  { name: 'Next.js', icon: '/skills/next.svg', monochrome: true },
  { name: 'Tailwind CSS', icon: '/skills/tailwind.svg' },
  { name: 'Bootstrap', icon: '/skills/bootstrap.svg' },
  { name: 'Git', icon: '/skills/git.svg' },
  { name: 'GitHub', icon: '/skills/github.svg', monochrome: true },
  { name: 'Vercel', icon: '/skills/vercel.svg', monochrome: true },
];
function SkillIcon({ skill, index }) {
  const ref = useRef(null);
  const raf = useRef(0);
  const target = useRef({ x: 50, y: 50 });
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const track = event => {
    if (event.pointerType === 'touch' || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    target.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    ref.current.dataset.active = 'true';
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      if (!ref.current) return;
      ref.current.style.setProperty('--skill-x', `${target.current.x}px`);
      ref.current.style.setProperty('--skill-y', `${target.current.y}px`);
    });
  };
  return <li className="pf-skill pf-section-item" style={{ '--item-delay': `${180 + index * 65}ms` }}>
    <div ref={ref} className={`pf-skill-logo ${skill.monochrome ? 'pf-skill-logo--mono' : ''}`} onPointerEnter={track} onPointerMove={track} onPointerLeave={() => { if (ref.current) ref.current.dataset.active = 'false'; }} onPointerCancel={() => { if (ref.current) ref.current.dataset.active = 'false'; }}>
      <img className="pf-skill-base" src={skill.icon} alt="" draggable={false} />
      {!skill.monochrome && <div className="pf-skill-color" aria-hidden="true"><img src={skill.icon} alt="" draggable={false} /></div>}
    </div>
    <span>{skill.name}</span>
  </li>;
}
export default function Skills() {
  return <ul className="pf-skills-grid" aria-label="Tecnologias e ferramentas">{SKILLS.map((skill, index) => <SkillIcon key={skill.name} skill={skill} index={index} />)}</ul>;
}
