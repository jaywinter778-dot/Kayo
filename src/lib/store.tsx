'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
export interface User { name: string; email: string; role: 'reader' | 'creator' | 'admin'; }
interface Store {
  user: User | null; login: (email: string, name?: string, role?: User['role']) => void; logout: () => void;
  bookmarks: string[]; toggleBookmark: (slug: string) => void;
  favourites: string[]; toggleFav: (slug: string) => void;
  history: { slug: string; chapter: number; at: string }[]; addHistory: (slug: string, chapter: number) => void;
  progress: Record<string, number>; setProgress: (key: string, pct: number) => void;
  customSeries: any[]; addCustomSeries: (s: any) => void;
}
const Ctx = createContext<Store | null>(null);
function load<T>(k: string, d: T): T { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [history, setHistory] = useState<{ slug: string; chapter: number; at: string }[]>([]);
  const [progress, setProgressState] = useState<Record<string, number>>({});
  const [customSeries, setCustomSeries] = useState<any[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setUser(load('kayo_user', null)); setBookmarks(load('kayo_bookmarks', [])); setFavourites(load('kayo_favs', []));
    setHistory(load('kayo_history', [])); setProgressState(load('kayo_progress', {})); setCustomSeries(load('kayo_custom', []));
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem('kayo_user', JSON.stringify(user)); }, [user, ready]);
  useEffect(() => { if (ready) localStorage.setItem('kayo_bookmarks', JSON.stringify(bookmarks)); }, [bookmarks, ready]);
  useEffect(() => { if (ready) localStorage.setItem('kayo_favs', JSON.stringify(favourites)); }, [favourites, ready]);
  useEffect(() => { if (ready) localStorage.setItem('kayo_history', JSON.stringify(history)); }, [history, ready]);
  useEffect(() => { if (ready) localStorage.setItem('kayo_progress', JSON.stringify(progress)); }, [progress, ready]);
  useEffect(() => { if (ready) localStorage.setItem('kayo_custom', JSON.stringify(customSeries)); }, [customSeries, ready]);
  const login = (email: string, name?: string, role: User['role'] = 'reader') => setUser({ email, name: name || email.split('@')[0], role });
  const logout = () => setUser(null);
  const toggleBookmark = (slug: string) => setBookmarks(b => b.includes(slug) ? b.filter(x => x !== slug) : [...b, slug]);
  const toggleFav = (slug: string) => setFavourites(b => b.includes(slug) ? b.filter(x => x !== slug) : [...b, slug]);
  const addHistory = (slug: string, chapter: number) => setHistory(h => [{ slug, chapter, at: new Date().toISOString() }, ...h.filter(x => !(x.slug === slug && x.chapter === chapter))].slice(0, 50));
  const setProgress = (key: string, pct: number) => setProgressState(p => ({ ...p, [key]: Math.max(p[key] || 0, Math.min(100, Math.round(pct))) }));
  const addCustomSeries = (s: any) => setCustomSeries(c => [s, ...c]);
  return <Ctx.Provider value={{ user, login, logout, bookmarks, toggleBookmark, favourites, toggleFav, history, addHistory, progress, setProgress, customSeries, addCustomSeries }}>{children}</Ctx.Provider>;
}
export function useStore() { const c = useContext(Ctx); if (!c) throw new Error('StoreProvider missing'); return c; }
export function useStoreSafe() { return useContext(Ctx); }
