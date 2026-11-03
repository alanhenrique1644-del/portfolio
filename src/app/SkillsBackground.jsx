'use client';
// Configuração exata solicitada. Fonte HorizonBloom pendente: registro exige licença.
// Depois de instalar o componente original, importe-o aqui:
// import HorizonBloom from '@/components/HorizonBloom';
// e use: <SkillsBackground component={HorizonBloom} /> em page.jsx.
export const HORIZON_BLOOM_CONFIG = {
  colors: ['#ff2900', '#af01ff'], horizon: 0.72, curvature: 1, tilt: 0,
  sunPosition: 0.15, sunrise: 1, spread: 0.4, atmosphere: 1, thickness: 1,
  rim: 1, flare: 1, airglow: 0.5, clouds: 0.5, stars: 0.5,
  aurora: 1.28, autoAurora: false, backgroundColor: '#0A0A0A',
  speed: 0.5, drift: 0.5, parallax: 1.28, bloom: 0.5, grain: 0.25,
  interactive: true, intro: true, paused: false,
};
export default function SkillsBackground({ component: HorizonBloom }) {
  return <div className="pf-skills-background" aria-hidden="true">
    {HorizonBloom ? <HorizonBloom {...HORIZON_BLOOM_CONFIG} /> : null}
  </div>;
}
