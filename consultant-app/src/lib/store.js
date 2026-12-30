// Demo store: everything lives in this browser. Nothing leaves the device.
// The live version swaps this file for Supabase calls with consultant sign-in.
import { makeDemoData } from './demo.js';

const KEY = 'leadnavora-app-demo-v1';
const USER = 'leadnavora-app-user';
let memory = null;
const ls = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* preview without storage */ } },
  del: (k) => { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};

export function load() {
  const raw = ls.get(KEY);
  if (raw) { try { return JSON.parse(raw); } catch { /* fall through */ } }
  if (memory) return memory;
  memory = makeDemoData();
  ls.set(KEY, JSON.stringify(memory));
  return memory;
}
export const save = (db) => { memory = db; ls.set(KEY, JSON.stringify(db)); };
export function reset() { ls.del(KEY); memory = null; }
export const getUser = () => ls.get(USER) || 'sharma';
export const setUser = (id) => ls.set(USER, id);
export const getPref = (k, d) => ls.get(`ln-${k}`) || d;
export const setPref = (k, v) => ls.set(`ln-${k}`, v);
