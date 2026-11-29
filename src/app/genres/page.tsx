import Link from 'next/link';
import { GENRES, SERIES } from '@/lib/data';
export default function Genres(){
  return (<div className="max-w-7xl mx-auto px-4 py-10"><h1 className="font-display font-black text-[42px] uppercase">Genres</h1><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">{GENRES.map(g=>{ const n=SERIES.filter(s=>s.genres.includes(g)).length; return (<Link key={g} href={`/genres/${encodeURIComponent(g)}`} className="border-2 border-black bg-white p-6 hover:bg-black hover:text-white group"><div className="font-display font-black text-[26px] uppercase">{g}</div><div className="text-sm opacity-60 mt-2">{n} series</div><div className="font-cond tracking-[.16em] uppercase text-[12px] mt-4 text-[#c8102e]">Explore →</div></Link>);})}</div></div>);
}
