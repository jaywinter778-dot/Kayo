import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSeries, SERIES, fmtViews } from '@/lib/data';
import CoverArt from '@/components/CoverArt';
import SeriesCard from '@/components/SeriesCard';
import SeriesActions from './actions';
export default async function SeriesPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ sort?: string }> }) {
  const { slug } = await params; const sp = await searchParams;
  const s = getSeries(slug); if (!s) notFound();
  const sort = sp.sort === 'asc' ? 'asc' : 'desc';
  const chapters = [...s.chapters].sort((a,b)=> sort==='asc' ? a.number-b.number : b.number-a.number);
  const related = SERIES.filter(x=>x.id!==s.id && x.genres.some(g=>s.genres.includes(g))).slice(0,6);
  const firstMode = s.modes[0];
  return (<div className="max-w-7xl mx-auto px-4 py-10">
    <div className="grid md:grid-cols-[300px_1fr] gap-10">
      <div><CoverArt series={s} className="aspect-[3/4] w-full border-2 border-black shadow-[8px_8px_0_#c8102e]" />
        <div className="mt-5 grid grid-cols-3 text-center border-2 border-black divide-x-2 divide-black bg-white"><div className="py-3"><div className="font-display font-black text-xl">★ {s.rating}</div><div className="text-[11px] uppercase tracking-wider text-neutral-500">{s.ratingsCount.toLocaleString()} ratings</div></div><div className="py-3"><div className="font-display font-black text-xl">{fmtViews(s.views)}</div><div className="text-[11px] uppercase tracking-wider text-neutral-500">Views</div></div><div className="py-3"><div className="font-display font-black text-xl">{s.chapters.length}</div><div className="text-[11px] uppercase tracking-wider text-neutral-500">Chapters</div></div></div>
      </div>
      <div>
        <div className="eyebrow text-[#c8102e]">{s.type.toUpperCase()} · {s.origin} · {s.year}</div>
        <h1 className="font-display font-black text-[42px] sm:text-[54px] leading-[.95] uppercase mt-2">{s.title}</h1>
        {s.altTitles.length>0 && <p className="text-neutral-500 mt-2">Also known as: {s.altTitles.join(' · ')}</p>}
        <p className="text-neutral-700 leading-relaxed mt-5 max-w-2xl">{s.description}</p>
        <div className="flex flex-wrap gap-2 mt-5">{s.genres.map(g=><Link key={g} href={`/genres/${encodeURIComponent(g)}`} className="chip hover:bg-black hover:text-white">{g}</Link>)}{s.tags.map(t=><span key={t} className="chip bg-neutral-100">#{t}</span>)}</div>
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-2 mt-6 text-sm max-w-2xl"><dt className="text-neutral-500">Author</dt><dd className="font-semibold">{s.author}</dd><dt className="text-neutral-500">Artist</dt><dd className="font-semibold">{s.artist}</dd><dt className="text-neutral-500">Status</dt><dd><span className="inline-block bg-black text-white px-2 py-0.5 text-xs uppercase tracking-wider">{s.status}</span></dd><dt className="text-neutral-500">Reading modes</dt><dd className="font-semibold capitalize">{s.modes.join(' · ')}</dd></dl>
        <SeriesActions slug={s.slug} firstChapter={1} mode={firstMode} />
      </div>
    </div>
    <div className="mt-12">
      <div className="flex items-center justify-between"><h2 className="font-display font-black text-[28px] uppercase">Chapters</h2><div className="flex gap-2"><Link href={`/series/${s.slug}?sort=desc`} className={`chip ${sort==='desc'?'bg-black text-white':''}`}>Newest first</Link><Link href={`/series/${s.slug}?sort=asc`} className={`chip ${sort==='asc'?'bg-black text-white':''}`}>Oldest first</Link></div></div>
      <div className="mt-4 border-2 border-black divide-y-2 divide-black bg-white">
        {chapters.map(c=>(<Link key={c.number} href={`/read/${s.slug}/${c.number}?mode=${firstMode}`} className="flex items-center gap-4 px-4 py-3 hover:bg-[#f7f3ec]"><span className="font-display font-black text-lg w-10">#{c.number}</span><span className="flex-1 font-semibold">{c.title}</span><span className="text-xs text-neutral-500 hidden sm:block">{c.pages} pages · {c.date}</span><span className="font-cond text-[12px] tracking-[.14em] uppercase">Read →</span></Link>))}
      </div>
    </div>
    {related.length>0 && <section className="mt-12"><h2 className="font-display font-black text-[28px] uppercase mb-6">You may also like</h2><div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">{related.map(r=><SeriesCard key={r.id} s={r} />)}</div></section>}
  </div>);
}
