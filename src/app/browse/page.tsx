'use client';
import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { GENRES, searchSeries } from '@/lib/data';
import SeriesCard from '@/components/SeriesCard';
function BrowseInner() {
  const sp = useSearchParams();
  const [type, setType] = useState(sp.get('type') || 'all');
  const [genre, setGenre] = useState('All');
  const [status, setStatus] = useState(sp.get('status') || 'All');
  const [sort, setSort] = useState(sp.get('sort') || 'popular');
  const [q, setQ] = useState('');
  const list = useMemo(()=>searchSeries(q, type, genre, status, sort), [q,type,genre,status,sort]);
  const title = type==='all' ? 'Browse the Collection' : type==='novel' ? 'Novels' : type.charAt(0).toUpperCase()+type.slice(1);
  return (<div className="max-w-7xl mx-auto px-4 py-10">
    <div className="eyebrow text-[#c8102e]">KAYO COLLECTION</div>
    <h1 className="font-display font-black text-[42px] uppercase mt-2">{title}</h1>
    <div className="flex flex-wrap gap-3 mt-6 items-center">
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search title, author, genre…" className="border-2 border-black px-4 py-2.5 w-full sm:w-[300px] bg-white" />
      <select value={type} onChange={e=>setType(e.target.value)} className="border-2 border-black px-3 py-2.5 bg-white">{['all','manga','manhwa','manhua','novel'].map(t=><option key={t} value={t}>{t==='all'?'All types':t}</option>)}</select>
      <select value={genre} onChange={e=>setGenre(e.target.value)} className="border-2 border-black px-3 py-2.5 bg-white">{['All',...GENRES].map(g=><option key={g}>{g}</option>)}</select>
      <select value={status} onChange={e=>setStatus(e.target.value)} className="border-2 border-black px-3 py-2.5 bg-white">{['All','Ongoing','Completed','Hiatus'].map(g=><option key={g}>{g}</option>)}</select>
      <select value={sort} onChange={e=>setSort(e.target.value)} className="border-2 border-black px-3 py-2.5 bg-white"><option value="popular">Most popular</option><option value="rating">Highest rated</option><option value="az">A – Z</option></select>
    </div>
    <p className="text-sm text-neutral-500 mt-4">{list.length} series found</p>
    {list.length===0 ? <div className="py-16 text-center"><p className="font-display text-2xl">Nothing in the mist yet.</p><p className="text-neutral-500 mt-2">Try a different search or filter.</p></div> :
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 mt-6">{list.map(s=><SeriesCard key={s.id} s={s} />)}</div>}
  </div>);
}
export default function Browse(){ return <Suspense><BrowseInner/></Suspense>; }
