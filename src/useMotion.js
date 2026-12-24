import { useEffect, useState } from 'react';

// Skip autoplay video for people who ask for less motion or less data.
export function useLiteMode() {
  const [lite, setLite] = useState(false);
  useEffect(() => {
    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const sd = navigator.connection?.saveData;
    setLite(Boolean(rm || sd));
  }, []);
  return lite;
}

// Adds the "in" class when an element scrolls into view.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

// Phones get Pexels' smaller 960x540 file (much lighter); if that file is missing, the video falls back to the full one.
const PHONE = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 820px)').matches;
export function small(src) {
  if (!PHONE || !src) return src;
  return src.replace(/\/(\d+)-(?:uhd_2560_1440|hd_1920_1080)_(\d+)fps\.mp4$/, '/$1-sd_960_540_$2fps.mp4');
}
export function fallback(original) {
  return (e) => { const v = e.currentTarget; if (v.dataset.full !== '1' && v.src !== original) { v.dataset.full = '1'; v.src = original; v.play?.().catch(() => {}); } };
}
