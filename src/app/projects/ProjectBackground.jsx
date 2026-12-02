'use client';

import NeonGlyphs from '@/components/NeonGlyphs';

const COLORS = ['#72007b', '#ff0404', '#6a2bb8', '#ff0000', '#72007b'];

export default function ProjectBackground() {
  return (
    <div className="project-background" aria-hidden="true">
      <NeonGlyphs
        colors={COLORS}
        cellSize={16}
        depth={12}
        tilt={25}
        turn={0}
        perspective={60}
        sway={0.5}
        density={0.06}
        speed={0.15}
        trails={0.25}
        glow={0.75}
        scramble={0.5}
        fade={0.75}
        aberration={0.5}
        mouseInteraction
        burstOnClick
        characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>?!"
        rotation={0}
        flicker={0.5}
        brightness={1}
        variation={0}
        opacity={1}
        intro
        lightMode={false}
      />
    </div>
  );
}
