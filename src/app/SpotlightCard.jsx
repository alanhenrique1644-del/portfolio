'use client';
import { useEffect, useRef } from 'react';
import './SpotlightCard.css';

// GlowCard fornecido pelo usuário, convertido de TSX para JSX.
const glowColorMap = {
  blue: { base: 220, spread: 200 }, purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 }, red: { base: 0, spread: 0 },
  orange: { base: 30, spread: 200 },
};
const sizes = { sm: [192, 256], md: [256, 320], lg: [320, 384] };
export function GlowCard({ children, className = '', glowColor = 'red', size = 'md', width, height, customSize = false }) {
  const cardRef = useRef(null);
  useEffect(() => {
    const syncPointer = ({ clientX: x, clientY: y }) => {
      if (!cardRef.current) return;
      cardRef.current.style.setProperty('--x', x.toFixed(2));
      cardRef.current.style.setProperty('--xp', (x / window.innerWidth).toFixed(2));
      cardRef.current.style.setProperty('--y', y.toFixed(2));
      cardRef.current.style.setProperty('--yp', (y / window.innerHeight).toFixed(2));
    };
    document.addEventListener('pointermove', syncPointer, { passive: true });
    return () => document.removeEventListener('pointermove', syncPointer);
  }, []);
  const { base, spread } = glowColorMap[glowColor] || glowColorMap.red;
  const dimensions = sizes[size] || sizes.md;
  const style = {
    '--base': base, '--spread': spread, '--radius': '14', '--border': '3',
    '--backdrop': 'hsl(0 0% 60% / 0.12)', '--backup-border': 'var(--backdrop)',
    '--size': '200', '--outer': '1',
    '--border-size': 'calc(var(--border, 2) * 1px)',
    '--spotlight-size': 'calc(var(--size, 150) * 1px)',
    '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
    width: width ?? (customSize ? undefined : dimensions[0]),
    height: height ?? (customSize ? undefined : dimensions[1]),
  };
  return <div ref={cardRef} data-glow className={`pf-glow-card ${className}`} style={style}>
    <div data-glow aria-hidden="true" />{children}
  </div>;
}
export default function SpotlightCard(props) { return <GlowCard {...props} glowColor="red" customSize />; }
