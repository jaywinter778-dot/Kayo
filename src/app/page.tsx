import Link from 'next/link';
import { SERIES } from '@/lib/data';
import CoverArt, { Motif } from '@/components/CoverArt';
import SeriesCard, { SeriesRow } from '@/components/SeriesCard';
export default function Home() {
  const featured = SERIES.find(s => s.slug === 'nocturne-ink')!;
  const trending = [...SERIES].sort((a,b)=>b.views-a.views).slice(0,6);
  const latest = SERIES.slice(0,6);
  const completed = SERIES.filter(s=>s.status==='Completed').slice(0,6);
  const editors = SERIES.filter(s=>s.editorsPick);
  const novels = SERIES.filter(s=>s.type==='novel').slice(0,6);
  return (<>
    {/* HERO — Santoni-inspired: black, huge serif, EXPERIENCE / COLLECTION toggle, ink wash */}
    <section className="bg-[#0a0a0a] text-[#f7f3ec] relative overflow-hidden">
      <div className="absolute inset-0 halftone-w opacity-10" />
      <div className="absolute right-[-40px] top-[80px] w-[320px] opacity-25 hidden md:block"><Motif motif="moon" color="#c8102e" className="w-full h-full" /></div>
      <div className="max-w-7xl mx-auto px-4 pt-10 pb-16 relative">
        <div className="flex justify-end mb-8"><div className="inline-flex border-2 border-white/80 bg-white text-black"><Link href="/read/nocturne-ink/1?mode=cinematic" className="px-5 py-2 font-cond text-[13px] tracking-[.18em] uppercase bg-black text-white">Experience</Link><Link href="/browse" className="px-5 py-2 font-cond text-[13px] tracking-[.18em] uppercase">Collection</Link></div></div>
        <div className="eyebrow text-[#c8102e]">Manga · Manhwa · Manhua · Novels</div>
        <h1 className="hero-title text-[52px] sm:text-[88px] lg:text-[118px] mt-4">Read<br/><span>Beyond</span> the<br/>Panel<span className="text-[#c8102e]">.</span></h1>
        <p className="max-w-xl text-white/70 text-[17px] leading-relaxed mt-6">A cinematic reading room for visual stories. Scroll through illustrated chapters like a film, flip classic pages, or sink into a novel — all in one quiet, premium place.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link href="/read/nocturne-ink/1?mode=cinematic" className="btn-blood">Start the Experience →</Link>
          <Link href="/browse" className="border-2 border-white px-6 py-3 font-cond tracking-[.18em] uppercase text-[13px] hover:bg-white hover:text-black">Browse the Collection</Link>
        </div>
        <div className="mt-12 grid sm:grid-cols-3 gap-4 max-w-3xl text-sm">
          <div className="border-t border-white/20 pt-3"><b className="text-white">Cinematic Mode</b><br/><span className="text-white/60">Full-width panels, narrative cards &amp; scene transitions.</span></div>
          <div className="border-t border-white/20 pt-3"><b className="text-white">Classic Mode</b><br/><span className="text-white/60">Page-by-page manga, RTL / LTR, progress saved.</span></div>
          <div className="border-t border-white/20 pt-3"><b className="text-white">Novel Mode</b><br/><span className="text-white/60">Adjustable type, themes, bookmarks &amp; TOC.</span></div>
        </div>
      </div>
      <div className="bg-[#f7f3ec] h-10" style={{clipPath:'polygon(0 100%,0 40%,8% 70%,16% 30%,26% 75%,38% 45%,50% 80%,64% 35%,78% 70%,90% 40%,100% 65%,100% 100%)'}} />
    </section>

    {/* FEATURED */}
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <CoverArt series={featured} className="aspect-[4/5] w-full border-2 border-black shadow-[10px_10px_0_#c8102e]" />
        <div>
          <div className="eyebrow text-[#c8102e]">Featured — Manga · Cinematic</div>
          <h2 className="font-display font-black text-[42px] sm:text-[56px] leading-[.95] uppercase mt-3">{featured.title}</h2>
          <p className="text-neutral-600 leading-relaxed mt-4">{featured.description}</p>
          <div className="flex flex-wrap gap-2 mt-5">{featured.genres.map(g=><span key={g} className="chip">{g}</span>)}<span className="chip bg-black text-white">★ {featured.rating} · {featured.views.toLocaleString()} views</span></div>
          <div className="text-sm text-neutral-500 mt-4">by {featured.author} · {featured.chapters.length} chapters · {featured.status}</div>
          <div className="flex flex-wrap gap-3 mt-7">
            <Link href="/read/nocturne-ink/1?mode=cinematic" className="btn-blood">Read Now — Cinematic</Link>
            <Link href="/series/nocturne-ink" className="btn-ghost">Series Details</Link>
          </div>
          <p className="text-xs text-neutral-400 mt-4">“In an immense land of nothingness. A lonely figure wanders through the mist.” — Chapter 1</p>
        </div>
      </div>
    </section>

    <SeriesRow title="Trending Now" sub="Most read this week" series={trending} href="/browse?sort=popular" />
    <section className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="eyebrow text-[#c8102e]">Editor&apos;s Picks</div>
        <h2 className="font-display font-black text-[36px] uppercase mt-2 mb-8">Chosen with care</h2>
        <div className="grid sm:grid-cols-3 gap-6">{editors.map(s=>(<Link key={s.id} href={`/series/${s.slug}`} className="group border border-white/20 p-5 hover:border-[#c8102e]"><div className="font-display font-bold text-[22px] leading-tight group-hover:text-[#c8102e]">{s.title}</div><div className="text-white/60 text-sm mt-2">{s.author} · {s.type} · ★ {s.rating}</div><p className="text-white/70 text-sm mt-3 line-clamp-3">{s.description}</p><div className="font-cond tracking-[.16em] uppercase text-[12px] mt-4 text-[#c8102e]">Read →</div></Link>))}</div>
      </div>
    </section>
    <SeriesRow title="Latest Updates" sub="Fresh chapters" series={latest} href="/latest" />
    <SeriesRow title="Completed Series" sub="Binge in full" series={completed} href="/browse?status=Completed" />
    <SeriesRow title="Novels to Sink Into" sub="Text-first reading" series={novels} href="/browse?type=novel" />
    <section className="max-w-7xl mx-auto px-4 pb-16">
      <div className="bg-[#c8102e] text-white p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between">
        <div><h2 className="font-display font-black text-[32px] sm:text-[40px] leading-none uppercase">Are you a creator?</h2><p className="text-white/80 mt-3 max-w-lg">Publish original manga, manhwa, manhua or novels. Submit, track readership, and reach readers — with admin approval before anything goes public.</p></div>
        <Link href="/studio" className="bg-black text-white px-7 py-4 font-cond tracking-[.18em] uppercase text-[13px] shrink-0">Open Creator Studio →</Link>
      </div>
    </section>
  </>);
}
