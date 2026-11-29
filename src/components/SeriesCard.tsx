import Link from 'next/link';
import type { Series } from '@/lib/data';
import { fmtViews } from '@/lib/data';
import CoverArt from './CoverArt';
export default function SeriesCard({ s, rank }: { s: Series; rank?: number }) {
  return (
    <Link href={`/series/${s.slug}`} className="group block">
      <div className="relative">
        {rank !== undefined && <div className="absolute -top-3 -left-2 z-10 font-display font-black text-[44px] leading-none text-[#c8102e] drop-shadow-[2px_2px_0_#fff]">{rank}</div>}
        <CoverArt series={s} className="aspect-[3/4] w-full border-2 border-black group-hover:shadow-[6px_6px_0_#c8102e] transition-shadow" />
        <span className="absolute top-2 right-2 bg-black text-white text-[10px] font-cond tracking-[.14em] uppercase px-2 py-1">{s.type}</span>
      </div>
      <div className="mt-3 font-display font-bold text-[17px] leading-tight group-hover:text-[#c8102e]">{s.title}</div>
      <div className="text-xs text-neutral-500 mt-1">{s.genres.slice(0,2).join(' · ')} — {s.status}</div>
      <div className="text-xs mt-1 flex gap-3"><span>★ {s.rating.toFixed(1)}</span><span>{fmtViews(s.views)} views</span><span>Ch. {s.chapters.length}</span></div>
    </Link>
  );
}
export function SeriesRow({ title, sub, series, href }: { title: string; sub?: string; series: Series[]; href?: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-end justify-between mb-6"><div><div className="eyebrow text-[#c8102e]">{sub || 'KAYO'}</div><h2 className="font-display font-black text-[32px] sm:text-[40px] leading-none uppercase mt-2">{title}</h2></div>{href && <Link href={href} className="font-cond text-[13px] tracking-[.16em] uppercase border-b-2 border-black pb-1">View all →</Link>}</div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">{series.map(s => <SeriesCard key={s.id} s={s} />)}</div>
    </section>
  );
}
