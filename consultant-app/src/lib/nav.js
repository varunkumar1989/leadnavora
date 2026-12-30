// In-page navigation (the preview frame does not pass #/paths, so routes live in state).
import { useEffect, useState } from 'react';

let current = { page: '', arg: '' };
const subs = new Set();
export function go(page = '', arg = '') {
  current = { page, arg };
  subs.forEach((f) => f(current));
  try { window.scrollTo(0, 0); } catch { /* ignore */ }
}
export function useNav() {
  const [r, setR] = useState(current);
  useEffect(() => { subs.add(setR); return () => subs.delete(setR); }, []);
  return r;
}
