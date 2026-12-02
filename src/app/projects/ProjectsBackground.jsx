'use client';
import LineSpiral from '@/components/LineSpiral';
const COLORS = ['#1e003d', '#89229c', '#f90000'];
export default function ProjectsBackground() {
  return <div className="projects-background" aria-hidden="true"><LineSpiral colors={COLORS} lines={3} layers={3} twist={1} speed={1} spin={0.2} streaks={0.6} glow={0.6} mouseInteraction clickBurst colorSpread={1} colorSpeed={0.15} direction="clockwise" thickness={1} warp={0.5} depth={1} blur={0.35} brightness={1} grain={0} fade={0} variation={0} opacity={1} intro mouseStrength={1} lightMode={false} /></div>;
}
