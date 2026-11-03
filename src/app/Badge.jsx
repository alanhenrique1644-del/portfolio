
'use client';
import { lazy, Suspense, useEffect, useState } from 'react';
const Lanyard = lazy(() => import('./Lanyard'));
export default function Badge({ active }) {
  const [art, setArt] = useState(null);
  useEffect(() => {
    if (!active) return;
    let alive = true;
    const photo = new Image();
    const backPhoto = new Image();
    const createArt = () => {
      if (!photo.naturalWidth || !backPhoto.naturalWidth) return;
      const front = document.createElement('canvas'); front.width = 640; front.height = 900;
      const ctx = front.getContext('2d');
      ctx.fillStyle = '#141117'; ctx.fillRect(0, 0, 640, 900);
      ctx.fillStyle = '#ef2347'; ctx.fillRect(0, 0, 640, 125);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 22px Arial'; ctx.fillText('ALAN / PORTFOLIO', 45, 91);
      const x = 38, y = 150, w = 564, h = 490;
      const scale = Math.min(w / photo.width, h / photo.height);
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      ctx.drawImage(photo, x + (w - photo.width * scale) / 2, y + (h - photo.height * scale) / 2, photo.width * scale, photo.height * scale); ctx.restore();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 43px Arial'; ctx.fillText('Alan Freitas', 42, 710);
      ctx.fillStyle = '#c5b0ba'; ctx.font = '20px Arial'; ctx.fillText('WEB DEVELOPMENT', 44, 749);
      ctx.fillStyle = '#f6e9ee';
      for (let i = 0; i < 105; i++) { if ((i * 7 % 11) > 3) ctx.fillRect(44 + i * 4.8, 795, i % 3 === 0 ? 3 : 2, 47); }
      const back = document.createElement('canvas'); back.width = 640; back.height = 900;
      const c = back.getContext('2d'); c.fillStyle = '#141117'; c.fillRect(0, 0, 640, 900);
      // Mantém a arte inteira: ajusta ao verso sem cortar o símbolo.
      c.fillStyle = '#050505'; c.fillRect(0, 0, 640, 900);
      const backScale = Math.min(640 / backPhoto.naturalWidth, 900 / backPhoto.naturalHeight);
      const backWidth = backPhoto.naturalWidth * backScale;
      const backHeight = backPhoto.naturalHeight * backScale;
      c.drawImage(backPhoto, (640 - backWidth) / 2, (900 - backHeight) / 2, backWidth, backHeight);
      if (alive) setArt({ front: front.toDataURL(), back: back.toDataURL() });
    };
    photo.onload = createArt;
    backPhoto.onload = createArt;
    photo.src = '/alan-about.png';
    backPhoto.src = '/badge-back.png';
    return () => { alive = false; };
  }, [active]);
  return <div className="pf-badge-stage" aria-label="Crachá de Alan Freitas: arraste para mover ou clique para virar">
    {!art && <img className="pf-badge-loading" src="/alan-about.png" alt="Alan Freitas" />}
    {art && <Suspense fallback={<img className="pf-badge-loading" src="/alan-about.png" alt="Alan Freitas" />}><Lanyard frontImage={art.front} backImage={art.back} imageFit="cover" cardColor="#ff0000" orientation="portrait" finish="holographic" cornerRadius={0.3} size={0.51} anchor="center" strapLength={0.5} strapColor="#ff0000" strapWidth={0.65} metal="silver" gravity={1} damping={0.5} elasticity={0.35} breeze={0.5} interactive intro /></Suspense>}
  </div>;
}
