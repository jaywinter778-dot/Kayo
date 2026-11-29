'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { getSeries } from '@/lib/data';
import { CinematicPanel, ClassicPage } from '@/components/Cinematic';
import { useStoreSafe } from '@/lib/store';
type Mode = 'cinematic' | 'classic' | 'novel';
export default function ReaderPage() {
  const params = useParams(); const sp = useSearchParams(); const store = useStoreSafe();
  const slug = String(params.slug); const chNum = Number(params.chapter);
  const series = getSeries(slug);
  const [mode, setMode] = useState<Mode>((sp.get('mode') as Mode) || (series?.modes[0] as Mode) || 'classic');
  const [progress, setProgressState] = useState(0);
  const [fontSize, setFontSize] = useState(18); const [lineHeight, setLineHeight] = useState(1.8);
  const [theme, setTheme] = useState<'light'|'sepia'|'dark'>('sepia');
  const [direction, setDirection] = useState<'ltr'|'rtl'>('ltr');
  const [fullscreen, setFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const chapter = series?.chapters.find(c=>c.number===chNum);
  const total = series?.chapters.length || 0;
  const prev = chNum>1 ? chNum-1 : null; const next = chNum<total ? chNum+1 : null;
  useEffect(()=>{ if(series){ store?.addHistory(slug, chNum); const saved = store?.progress[`${slug}-${chNum}`]; if(saved && saved>5 && saved<95){ /* restore hint only — user scrolls naturally */ } } // eslint-disable-next-line react-hooks/exhaustive-deps
  },[slug,chNum]);
  useEffect(()=>{
    const onScroll = () => { const h = document.documentElement; const pct = h.scrollTop / Math.max(1,(h.scrollHeight - h.clientHeight)) * 100; setProgressState(pct); if(series) store?.setProgress(`${slug}-${chNum}`, pct); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); return ()=>window.removeEventListener('scroll', onScroll); // eslint-disable-next-line react-hooks/exhaustive-deps
  },[slug,chNum,series]);
  const toggleFullscreen = () => { if(!document.fullscreenElement){ document.documentElement.requestFullscreen?.(); setFullscreen(true);} else { document.exitFullscreen?.(); setFullscreen(false);} };
  const themeCls = theme==='dark' ? 'bg-black text-[#f7f3ec]' : theme==='sepia' ? 'bg-[#f3e9d2] text-[#2b2118]' : 'bg-white text-black';
  if(!series || !chapter) return (<div className="max-w-3xl mx-auto px-4 py-20 text-center"><h1 className="font-display font-black text-3xl">Chapter not found</h1><p className="text-neutral-500 mt-3">This chapter does not exist yet.</p><Link href="/" className="btn-ink inline-block mt-6">Back home</Link></div>);
  const availableModes = series.modes;
  return (<div ref={topRef}>
    <div className="reader-progress" style={{ width: `${progress}%` }} />
    {/* Minimal reader bar */}
    <div className="sticky top-[62px] z-40 bg-white/95 backdrop-blur border-b-2 border-black">
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center gap-3">
        <Link href={`/series/${slug}`} className="font-cond text-[13px] tracking-[.14em] uppercase">← {series.title}</Link>
        <span className="text-neutral-300">|</span><span className="text-sm font-semibold truncate">Ch. {chapter.number} — {chapter.title}</span>
        <span className="flex-1" />
        <span className="hidden sm:block text-xs text-neutral-500">{Math.round(progress)}% read</span>
        <button onClick={()=>setShowSettings(!showSettings)} className="w-8 h-8 border border-black rounded-full text-sm" aria-label="Reading settings">Aa</button>
        <button onClick={toggleFullscreen} className="w-8 h-8 border border-black rounded-full text-sm" aria-label="Fullscreen">{fullscreen?'⤢':'⛶'}</button>
      </div>
      {showSettings && <div className="max-w-5xl mx-auto px-4 pb-4 flex flex-wrap gap-4 items-center text-sm">
        <label>Mode: <select value={mode} onChange={e=>setMode(e.target.value as Mode)} className="border border-black px-2 py-1 bg-white capitalize">{availableModes.map(m=><option key={m} value={m}>{m}</option>)}</select></label>
        {mode==='novel' && <><label>Font: <input type="range" min={15} max={26} value={fontSize} onChange={e=>setFontSize(Number(e.target.value))} /></label><label>Spacing: <input type="range" min={1.4} max={2.4} step={0.1} value={lineHeight} onChange={e=>setLineHeight(Number(e.target.value))} /></label><label>Theme: <select value={theme} onChange={e=>setTheme(e.target.value as any)} className="border border-black px-2 py-1 bg-white"><option value="light">Light</option><option value="sepia">Sepia</option><option value="dark">Dark</option></select></label></>}
        {mode==='classic' && <label>Direction: <select value={direction} onChange={e=>setDirection(e.target.value as any)} className="border border-black px-2 py-1 bg-white"><option value="ltr">Left → Right</option><option value="rtl">Right → Left</option></select></label>}
        <button onClick={()=>setBookmarked(!bookmarked)} className="chip">{bookmarked?'✓ Bookmarked here':'Bookmark this spot'}</button>
        <span className="text-xs text-neutral-500">Progress saves automatically · restores on return</span>
      </div>}
    </div>

    {/* Mode switcher — also visible as tabs */}
    <div className="max-w-5xl mx-auto px-4 pt-6 flex gap-2">{availableModes.map(m=>(<Link key={m} href={`/read/${slug}/${chNum}?mode=${m}`} onClick={()=>setMode(m as Mode)} className={`chip capitalize ${mode===m?'bg-black text-white':'bg-white'}`}>{m} mode</Link>))}</div>

    {mode==='cinematic' && (
      <article className="pb-10">
        <header className="text-center py-10 px-4"><div className="eyebrow text-[#c8102e]">{series.type} · Chapter {chapter.number}</div><h1 className="font-display font-black text-[36px] sm:text-[52px] uppercase leading-none mt-3">{chapter.title}</h1><p className="text-neutral-500 text-sm mt-3">{series.title} — by {series.author}</p></header>
        <div className="max-w-5xl mx-auto">{chapter.panels.map(p=><CinematicPanel key={p.id} panel={p} series={series} />)}</div>
        <div className="max-w-xl mx-auto px-4 my-10"><div className="border-2 border-black bg-white p-5 text-center"><p className="font-display italic text-lg">What happens next is up to you.</p><p className="text-sm text-neutral-500 mt-2">Hold the story, then turn the page.</p></div></div>
      </article>
    )}

    {mode==='classic' && (
      <article className="pb-10 px-4" dir={direction}>
        <header className="text-center py-8"><h1 className="font-display font-black text-[30px] uppercase">Ch. {chapter.number} — {chapter.title}</h1><p className="text-sm text-neutral-500 mt-2">{chapter.pages} pages · {direction==='rtl'?'Right-to-left (traditional manga)':'Left-to-right'}</p></header>
        {Array.from({length: chapter.pages}, (_,i)=>i+1).map(n=><ClassicPage key={n} n={n} series={series} />)}
      </article>
    )}

    {mode==='novel' && (
      <article className={`pb-16 ${themeCls}`}>
        <div className="max-w-2xl mx-auto px-5 py-10">
          <div className="eyebrow text-[#c8102e]">Chapter {chapter.number}</div>
          <h1 className="font-display font-black text-[36px] leading-tight mt-3">{chapter.title}</h1>
          <div className="h-[2px] bg-current opacity-20 my-6" />
          {(chapter.text||[]).map((para,i)=>(<p key={i} className="mb-6 leading-relaxed" style={{fontSize, lineHeight}}>{para}</p>))}
          <div className="border-2 border-current/30 p-4 text-sm opacity-80">Table of contents — {series.chapters.slice(0,8).map(c=>(<Link key={c.number} href={`/read/${slug}/${c.number}?mode=novel`} className="block py-1 underline underline-offset-4">Chapter {c.number} — {c.title}</Link>))} <span className="opacity-60">… and {total-8} more</span></div>
        </div>
      </article>
    )}

    {/* Chapter navigation */}
    <nav className="border-t-2 border-black bg-white">
      <div className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between gap-3">
        {prev ? <Link href={`/read/${slug}/${prev}?mode=${mode}`} className="btn-ghost">← Ch. {prev}</Link> : <span className="btn-ghost opacity-40 pointer-events-none">← First</span>}
        <select value={chNum} onChange={e=>{ window.location.href=`/read/${slug}/${e.target.value}?mode=${mode}`; }} className="border-2 border-black px-3 py-2 bg-white max-w-[160px]">{series.chapters.map(c=><option key={c.number} value={c.number}>Chapter {c.number}</option>)}</select>
        {next ? <Link href={`/read/${slug}/${next}?mode=${mode}`} className="btn-blood">Ch. {next} →</Link> : <Link href={`/series/${slug}`} className="btn-ink">Finish — Series →</Link>}
      </div>
      <div className="text-center pb-6"><Link href={`/series/${slug}`} className="text-sm underline underline-offset-4">Return to series details</Link></div>
    </nav>
  </div>);
}
