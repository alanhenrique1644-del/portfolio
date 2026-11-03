'use client';
import { useEffect, useRef } from 'react';
// Fundo próprio inspirado na grade e iluminação do Hexagonal Vault.
export default function HexagonalVaultBackground() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const section = canvas.closest('section');
    const stage = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 1, height = 1, frame = 0, visible = false, last = 0, revealAt = null;
    const pointer = { x: .5, y: .45, active: false };
    const draw = now => {
      frame = 0;
      if (!visible || document.hidden) return;
      if (now - last < 32 && !reduced) { frame = requestAnimationFrame(draw); return; }
      last = now;
      const ready = section.classList.contains('pf-section--visible');
      if (ready && revealAt === null) revealAt = now;
      const elapsed = revealAt === null ? -10000 : now - revealAt;
      ctx.fillStyle = '#09070d'; ctx.fillRect(0, 0, width, height);
      const lx = pointer.active ? pointer.x : width * (.5 + (reduced ? 0 : Math.sin(now * .00013) * .16));
      const ly = pointer.active ? pointer.y : height * .48;
      const glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, 480);
      glow.addColorStop(0, '#d31c3b35'); glow.addColorStop(.6, '#6d17401c'); glow.addColorStop(1, '#09070d00');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);
      // Hexágonos regulares: mesma largura anterior, altura cerca de 13% menor.
      const r = 90, dy = Math.sqrt(3) * r;
      const yScale = 1;
      for (let col = -1; col < width / (r * 1.5) + 1; col++) {
        for (let row = -1; row < height / dy + 1; row++) {
          const x = col * r * 1.5, y = row * dy + (col % 2) * dy / 2;
          const distance = Math.hypot(x - lx, y - ly);
          const light = Math.max(0, 1 - distance / 370);
          const delay = Math.hypot(x - width / 2, y - height / 2) * .7;
          const progress = reduced ? 1 : Math.max(0, Math.min(1, (elapsed - delay) / 1400));
          const ease = 1 - Math.pow(1 - progress, 3);
          if (ease <= 0) continue;
          ctx.globalAlpha = ease;
          const radius = (r - 2) * (.72 + .28 * ease);
          ctx.beginPath();
          for (let i = 0; i < 6; i++) { const angle = Math.PI / 3 * i; const px = x + radius * Math.cos(angle), py = y + radius * Math.sin(angle) * yScale; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
          ctx.closePath();
          ctx.fillStyle = `rgba(150,12,35,${.025 + light * .15})`; ctx.fill();
          ctx.strokeStyle = `rgba(243,36,76,${.07 + light * .5})`; ctx.lineWidth = 1; ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduced) frame = requestAnimationFrame(draw);
    };
    const start = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const resize = () => { width = stage.clientWidth; height = stage.clientHeight; const dpr = Math.min(devicePixelRatio || 1, 1.5); canvas.width = width * dpr; canvas.height = height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); start(); };
    const move = e => { const rect = stage.getBoundingClientRect(); pointer.x = e.clientX - rect.left; pointer.y = e.clientY - rect.top; pointer.active = true; start(); };
    const leave = () => { pointer.active = false; start(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else { cancelAnimationFrame(frame); frame = 0; } });
    observer.observe(section);
    const sizeObserver = new ResizeObserver(resize); sizeObserver.observe(stage);
    section.addEventListener('pointermove', move); section.addEventListener('pointerleave', leave);
    document.addEventListener('visibilitychange', start);
    const revealObserver = new MutationObserver(start); revealObserver.observe(section, { attributes: true, attributeFilter: ['class'] });
    resize();
    return () => { revealObserver.disconnect(); cancelAnimationFrame(frame); observer.disconnect(); sizeObserver.disconnect(); section.removeEventListener('pointermove', move); section.removeEventListener('pointerleave', leave); document.removeEventListener('visibilitychange', start); };
  }, []);
  return <div className="pf-project-vault" aria-hidden="true"><canvas ref={ref} /></div>;
}
