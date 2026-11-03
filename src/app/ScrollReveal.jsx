
'use client';
import { useEffect, useRef, useState } from 'react';
export default function ScrollReveal({ id, children, onReveal }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timer = window.setTimeout(() => { setVisible(true); onReveal?.(); }, 180);
    }, { threshold: 0.12 });
    observer.observe(ref.current);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, [onReveal]);
  return <section id={id} ref={ref} className={`pf-section ${visible ? 'pf-section--visible' : ''}`}>{children}</section>;
}
