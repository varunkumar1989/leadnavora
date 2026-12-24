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
