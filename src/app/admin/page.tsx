'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SERIES, GENRES } from '@/lib/data';
import type { Panel } from '@/lib/data';
import { CinematicPanel } from '@/components/Cinematic';
import { useStoreSafe } from '@/lib/store';
const DEMO_SERIES = SERIES[0];
type Block = Panel;
const INITIAL_BLOCKS: Block[] = [
  { id:'b1', kind:'hero', motif:'moon', caption:'Nocturne Ink — Chapter 1' },
  { id:'b2', kind:'narrative', text:'In an immense land of nothingness. A lonely figure wanders through the mist.' },
  { id:'b3', kind:'dialogue', speaker:'???', text:'You cannot run from a story that already knows your name.' },
  { id:'b4', kind:'red', text:'There is no time. He must see it through the end.' },
  { id:'b5', kind:'black', text:'To be continued —' },
];
export default function Admin(){
  const store = useStoreSafe();
  const [tab,setTab]=useState<'overview'|'series'|'editor'|'creators'|'settings'>('overview');
  const [blocks,setBlocks]=useState<Block[]>(INITIAL_BLOCKS);
  const [preview,setPreview]=useState(false);
  const [newTitle,setNewTitle]=useState(''); const [newType,setNewType]=useState('manga'); const [newAuthor,setNewAuthor]=useState(''); const [msg,setMsg]=useState('');
  const [unpublished,setUnpublished]=useState<string[]>([]);
  const [audit,setAudit]=useState<string[]>(['2026-11-30 01:20 — Admin signed in','2026-11-29 23:40 — Chapter 32 of Solo Ember published','2026-11-29 22:10 — Creator submission “Paper Moon Academy” approved']);
  const totalViews = SERIES.reduce((a,s)=>a+s.views,0);
  const addBlock=(kind:Block['kind'])=>setBlocks(b=>[...b,{id:'b'+Date.now(), kind, text: kind==='narrative'||kind==='dialogue'||kind==='red'?'Edit this text…':undefined, speaker: kind==='dialogue'?'Hero':undefined, motif:'moon'}]);
  const move=(i:number,dir:number)=>{ const n=[...blocks]; const j=i+dir; if(j<0||j>=n.length) return; [n[i],n[j]]=[n[j],n[i]]; setBlocks(n); };
  const saveLayout=()=>{ localStorage.setItem('kayo_layout_nocturne', JSON.stringify(blocks)); setAudit(a=>[`${new Date().toISOString().slice(0,16).replace('T',' ')} — Cinematic layout saved (${blocks.length} blocks)`,...a]); setMsg('Layout saved. Reuse it from Settings → Saved layouts.'); };
  const createSeries=(e:React.FormEvent)=>{ e.preventDefault(); if(!newTitle.trim()){ setMsg('Give the series a title first.'); return; } const slug=newTitle.toLowerCase().replace(/[^a-z0-9]+/g,'-'); store?.addCustomSeries({ slug, title:newTitle, type:newType, author:newAuthor||'KAYO Creator', status:'Ongoing', genres:['Fantasy'], rating:0, views:0, chapters:0 }); setAudit(a=>[`${new Date().toISOString().slice(0,16).replace('T',' ')} — Series “${newTitle}” created (draft)`,...a]); setMsg(`“${newTitle}” created as a draft. Publish it from the Series tab.`); setNewTitle(''); setNewAuthor(''); };
  if(!store?.user || store.user.role!=='admin') return (<div className="max-w-md mx-auto px-4 py-16 text-center"><h1 className="font-display font-black text-3xl uppercase">Admin only</h1><p className="text-neutral-500 mt-3">Sign in as the owner to manage KAYO.</p><p className="text-sm mt-4 bg-white border-2 border-black p-4">Demo admin: <b>owner@kayo.in</b> / <b>Kayo123</b></p><Link href="/auth/login" className="btn-blood inline-block mt-6">Sign in as admin</Link></div>);
  return (<div className="max-w-7xl mx-auto px-4 py-10">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><div className="eyebrow text-[#c8102e]">Owner control</div><h1 className="font-display font-black text-[40px] uppercase mt-1">Admin Dashboard</h1></div><Link href="/" className="btn-ghost">View site →</Link></div>
    <div className="flex gap-2 mt-6 overflow-x-auto no-scrollbar">{(['overview','series','editor','creators','settings'] as const).map(t=><button key={t} onClick={()=>setTab(t)} className={`chip capitalize whitespace-nowrap ${tab===t?'bg-black text-white':'bg-white'}`}>{t==='editor'?'Cinematic Editor':t}</button>)}</div>
    {msg && <p className="mt-4 bg-green-50 border-2 border-black p-3 text-sm">{msg}</p>}

    {tab==='overview' && <div className="mt-8">
      <div className="grid sm:grid-cols-4 gap-4"><div className="border-2 border-black bg-white p-5"><div className="font-display font-black text-3xl">{SERIES.length + (store.customSeries?.length||0)}</div><div className="text-sm text-neutral-500">Series</div></div><div className="border-2 border-black bg-white p-5"><div className="font-display font-black text-3xl">{SERIES.reduce((a,s)=>a+s.chapters.length,0)}</div><div className="text-sm text-neutral-500">Chapters</div></div><div className="border-2 border-black bg-white p-5"><div className="font-display font-black text-3xl">{(totalViews/1e6).toFixed(1)}M</div><div className="text-sm text-neutral-500">Total views</div></div><div className="border-2 border-black bg-white p-5"><div className="font-display font-black text-3xl">3</div><div className="text-sm text-neutral-500">Submissions pending</div></div></div>
      <h2 className="font-display font-bold text-2xl mt-10 mb-4">Audit log</h2><div className="border-2 border-black bg-white divide-y">{audit.map((a,i)=><div key={i} className="px-4 py-3 text-sm">{a}</div>)}</div>
    </div>}

    {tab==='series' && <div className="mt-8 grid lg:grid-cols-[1fr_360px] gap-8">
      <div><h2 className="font-display font-bold text-2xl mb-4">All series ({SERIES.length})</h2><div className="border-2 border-black bg-white divide-y max-h-[560px] overflow-auto">{SERIES.map(s=>(<div key={s.id} className="flex items-center gap-3 px-4 py-3"><span className="flex-1"><b>{s.title}</b> <span className="text-sm text-neutral-500">· {s.type} · {s.chapters.length} ch.</span></span><button onClick={()=>{ setUnpublished(u=>u.includes(s.slug)?u.filter(x=>x!==s.slug):[...u,s.slug]); setAudit(a=>[`${new Date().toISOString().slice(0,16).replace('T',' ')} — “${s.title}” ${unpublished.includes(s.slug)?'published':'unpublished'}`,...a]); }} className="chip">{unpublished.includes(s.slug)?'Unpublished':'Published'}</button><Link href={`/series/${s.slug}`} className="chip">View</Link></div>))}</div></div>
      <form onSubmit={createSeries} className="border-2 border-black bg-white p-5 h-fit"><h3 className="font-display font-bold text-xl">Add a series</h3><input value={newTitle} onChange={e=>setNewTitle(e.target.value)} placeholder="Title" className="border-2 border-black px-3 py-2 w-full mt-4 bg-white" /><select value={newType} onChange={e=>setNewType(e.target.value)} className="border-2 border-black px-3 py-2 w-full mt-3 bg-white">{['manga','manhwa','manhua','novel'].map(t=><option key={t}>{t}</option>)}</select><input value={newAuthor} onChange={e=>setNewAuthor(e.target.value)} placeholder="Author" className="border-2 border-black px-3 py-2 w-full mt-3 bg-white" /><button className="btn-blood w-full mt-4">Create draft</button><p className="text-xs text-neutral-500 mt-3">Covers are uploaded as images in production (Cloudflare R2). In this demo, covers are generated from the series palette.</p><p className="text-xs text-neutral-500 mt-2">Genres available: {GENRES.join(', ')}</p></form>
    </div>}

    {tab==='editor' && <div className="mt-8 grid lg:grid-cols-[360px_1fr] gap-8">
      <div className="border-2 border-black bg-white p-5 h-fit">
        <h2 className="font-display font-bold text-xl">Cinematic Editor</h2><p className="text-sm text-neutral-500 mt-2">Build a vertical chapter without code. Add blocks, edit text, reorder, preview.</p>
        <div className="flex flex-wrap gap-2 mt-4">{(['hero','wide','tall','image','narrative','dialogue','red','black'] as Block['kind'][]).map(k=><button key={k} onClick={()=>addBlock(k)} className="chip capitalize">+ {k}</button>)}</div>
        <div className="mt-5 space-y-3 max-h-[420px] overflow-auto">{blocks.map((b,i)=>(<div key={b.id} className="border border-black p-3"><div className="flex justify-between text-xs uppercase tracking-wider"><b>{i+1}. {b.kind}</b><span><button onClick={()=>move(i,-1)} className="px-1">↑</button><button onClick={()=>move(i,1)} className="px-1">↓</button><button onClick={()=>setBlocks(blocks.filter(x=>x.id!==b.id))} className="px-1 text-[#c8102e]">✕</button></span></div>{(b.kind==='narrative'||b.kind==='dialogue'||b.kind==='red') && <textarea value={b.text||''} onChange={e=>setBlocks(blocks.map(x=>x.id===b.id?{...x,text:e.target.value}:x))} className="border border-black w-full mt-2 p-2 text-sm bg-white" rows={2} />}{b.kind==='dialogue' && <input value={b.speaker||''} onChange={e=>setBlocks(blocks.map(x=>x.id===b.id?{...x,speaker:e.target.value}:x))} placeholder="Speaker" className="border border-black w-full mt-2 p-2 text-sm bg-white" />}</div>))}</div>
        <div className="flex gap-2 mt-5"><button onClick={()=>setPreview(!preview)} className="btn-ink flex-1">{preview?'Hide preview':'Preview chapter'}</button><button onClick={saveLayout} className="btn-blood flex-1">Save layout</button></div>
        <p className="text-xs text-neutral-500 mt-3">Saved layouts are reusable: apply this block order to any chapter from Settings.</p>
      </div>
      <div>{preview ? <div className="border-2 border-black bg-[#f7f3ec]"><div className="text-center py-4 border-b-2 border-black font-cond tracking-[.2em] uppercase text-[12px]">Preview — Nocturne Ink · Ch. 1</div>{blocks.map(b=><CinematicPanel key={b.id} panel={b} series={DEMO_SERIES} />)}</div> : <div className="border-2 border-dashed border-black p-10 text-center text-neutral-500">Press <b>Preview chapter</b> to see the full cinematic flow exactly as readers will.</div>}</div>
    </div>}

    {tab==='creators' && <div className="mt-8"><h2 className="font-display font-bold text-2xl mb-4">Creator submissions — approval queue</h2><div className="space-y-4">{[['Paper Moon Academy — Yuki Tanaka','Manga · Romance · 12 pages uploaded','Pending'],['Ghost Parcel — Sora Abe','Manga · Mystery · 8 pages uploaded','Pending'],['Wind Whisperer — Tang Yue','Manhua · Adventure · 20 pages uploaded','Pending']].map(([t,d,s])=>(<div key={t} className="border-2 border-black bg-white p-5 flex flex-wrap justify-between gap-3"><div><b className="font-display text-lg">{t}</b><p className="text-sm text-neutral-500">{d}</p></div><div className="flex gap-2"><button onClick={()=>setAudit(a=>[`${new Date().toISOString().slice(0,16).replace('T',' ')} — Submission “${t}” approved`,...a])} className="btn-blood">Approve</button><button className="btn-ghost">Reject</button></div></div>))}<p className="text-sm text-neutral-500">Only content creators own or have permission to distribute is accepted.</p></div></div>}

    {tab==='settings' && <div className="mt-8 max-w-2xl"><h2 className="font-display font-bold text-2xl mb-4">Settings</h2><div className="border-2 border-black bg-white p-5 space-y-4 text-sm"><p><b>Mode:</b> demo-local — set <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and R2 keys in <code>.env.local</code> to go live (see README).</p><p><b>Saved layouts:</b> 1 layout saved in this browser (“Nocturne Ink — Chapter 1”, {blocks.length} blocks).</p><p><b>Storage:</b> covers &amp; chapter images → Cloudflare R2 bucket <code>kayo-media</code>. Never store large images in the database.</p><p><b>SEO:</b> homepage, series and chapter pages carry titles and descriptions; sitemap is generated from the catalogue.</p></div></div>}
  </div>);
}
