'use client';
import Link from 'next/link';
import { useStoreSafe } from '@/lib/store';
import { SERIES, getSeries } from '@/lib/data';
import SeriesCard from '@/components/SeriesCard';
export default function Library(){
  const store = useStoreSafe();
  if(!store) return null;
  const bookmarked = store.bookmarks.map(getSeries).filter(Boolean) as any[];
  const favs = store.favourites.map(getSeries).filter(Boolean) as any[];
  const hist = store.history.map(h=>({ ...h, s: getSeries(h.slug) })).filter(x=>x.s);
  return (<div className="max-w-7xl mx-auto px-4 py-10">
    <h1 className="font-display font-black text-[42px] uppercase">My Library</h1>
    {!store.user && <p className="mt-3 bg-[#fff3cd] border-2 border-black p-4 max-w-xl">You are browsing as a guest — bookmarks and history are saved on this device. <Link href="/auth/login" className="underline font-semibold">Sign in</Link> to sync them.</p>}
    <h2 className="font-display font-bold text-2xl mt-10 mb-4">Continue Reading</h2>
    {hist.length===0 ? <p className="text-neutral-500">No history yet. Open a chapter and it will appear here.</p> : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{hist.slice(0,6).map(h=>(<Link key={h.slug+h.chapter} href={`/read/${h.slug}/${h.chapter}?mode=${h.s!.modes[0]}`} className="border-2 border-black bg-white p-4 flex justify-between gap-3 hover:shadow-[5px_5px_0_#c8102e]"><span><b className="font-display">{h.s!.title}</b><br/><span className="text-sm text-neutral-500">Chapter {h.chapter} · {new Date(h.at).toLocaleDateString()}</span></span><span>→</span></Link>))}</div>}
    <h2 className="font-display font-bold text-2xl mt-10 mb-4">Bookmarks ({bookmarked.length})</h2>
    {bookmarked.length===0 ? <p className="text-neutral-500">No bookmarks yet.</p> : <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">{bookmarked.map(s=><SeriesCard key={s.id} s={s} />)}</div>}
    <h2 className="font-display font-bold text-2xl mt-10 mb-4">Favourites ({favs.length})</h2>
    {favs.length===0 ? <p className="text-neutral-500">No favourites yet.</p> : <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">{favs.map(s=><SeriesCard key={s.id} s={s} />)}</div>}
  </div>);
}
