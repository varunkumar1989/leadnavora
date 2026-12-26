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

// Marks an element with data-in when it scrolls into view. A data attribute (not a class) is used
// because React rewrites className on re-render (e.g. a card becoming "on"), which used to wipe the
// "in" class and make cards vanish. New .reveal elements added later are observed too.
export function useReveal() {
  useEffect(() => {
    const show = (el) => el.setAttribute('data-in', '');
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(show); return undefined; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    const watch = (root) => { if (root.nodeType !== 1) return; if (root.matches?.('.reveal:not([data-in])')) io.observe(root); root.querySelectorAll?.('.reveal:not([data-in])').forEach((e) => io.observe(e)); };
    watch(document.body);
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(watch)));
    mo.observe(document.body, { childList: true, subtree: true });
    // Safety net: anything still hidden after a fast jump to the end of the page is shown.
    const late = () => { if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 40) document.querySelectorAll('.reveal:not([data-in])').forEach(show); };
    window.addEventListener('scroll', late, { passive: true });
    return () => { io.disconnect(); mo.disconnect(); window.removeEventListener('scroll', late); };
  }, []);
}

// Phones get Pexels' smaller 960x540 file (much lighter); if that file is missing, the video falls back to the full one.
export const PHONE = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 820px)').matches;
export function small(src) {
  if (!PHONE || !src) return src;
  return src.replace(/\/(\d+)-(?:uhd_2560_1440|hd_1920_1080)_(\d+)fps\.mp4$/, '/$1-sd_960_540_$2fps.mp4');
}
export function fallback(original) {
  return (e) => { const v = e.currentTarget; if (v.dataset.full !== '1' && v.src !== original) { v.dataset.full = '1'; v.src = original; v.play?.().catch(() => {}); } };
}
