'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { searchSeries } from '@/lib/data';
import SeriesCard from '@/components/SeriesCard';
function Inner(){
  const sp = useSearchParams(); const [q,setQ]=useState(sp.get('q')||'');
  const list = searchSeries(q);
  return (<div className="max-w-7xl mx-auto px-4 py-10"><h1 className="font-display font-black text-[42px] uppercase">Search</h1><p className="text-neutral-500 mt-2">Search by title, alternative title, author, artist, genre or tag.</p><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Try “Nocturne”, “Han Seo-Jun”, “Fantasy”… " className="border-2 border-black px-4 py-3 w-full max-w-xl bg-white mt-6" /><p className="text-sm text-neutral-500 mt-4">{q?`${list.length} result${list.length===1?'':'s'} for “${q}”`:'Type to search the full catalogue.'}</p><div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 mt-6">{list.map(s=><SeriesCard key={s.id} s={s} />)}</div></div>);
}
export default function Search(){ return <Suspense><Inner/></Suspense>; }
