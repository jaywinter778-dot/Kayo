'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useStoreSafe } from '@/lib/store';
export function Logo() {
  return (<Link href="/" className="flex items-baseline gap-1 shrink-0"><span className="font-display font-black text-[24px] tracking-tight text-white leading-none">KAY<span className="text-[#c8102e]">O</span></span><span className="w-2 h-2 rounded-full bg-[#c8102e] inline-block" /></Link>);
}
const LINKS = [['Home','/'],['Manga','/browse?type=manga'],['Manhwa','/browse?type=manhwa'],['Manhua','/browse?type=manhua'],['Novels','/browse?type=novel'],['Genres','/genres'],['Latest','/latest']];
export default function Nav() {
  const path = usePathname(); const router = useRouter(); const store = useStoreSafe();
  const [open, setOpen] = useState(false); const [q, setQ] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  return (
    <header className="bg-[#0a0a0a] text-white sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-[62px] flex items-center gap-4">
        <Logo />
        <nav className="hidden lg:flex items-center gap-5 ml-4">{LINKS.map(([l,h]) => <Link key={h+l} href={h} className={`font-cond text-[13px] tracking-[.16em] uppercase ${path===h||path.startsWith(h.split('?')[0])&&h!=='/'?'text-white':'text-white/60'} hover:text-white`}>{l}</Link>)}</nav>
        <div className="flex-1" />
        {showSearch ? (
          <form onSubmit={e=>{e.preventDefault(); router.push('/search?q='+encodeURIComponent(q)); setShowSearch(false);}} className="flex items-center gap-2">
            <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Search title, author, genre…" className="bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm w-[220px] sm:w-[280px] text-white placeholder:text-white/50" />
            <button className="text-sm text-white/70">✕</button>
          </form>
        ) : <button onClick={()=>setShowSearch(true)} className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center" aria-label="Search">⌕</button>}
        <Link href="/library" className="hidden sm:block font-cond text-[13px] tracking-[.16em] uppercase text-white/70 hover:text-white">Library</Link>
        {store?.user ? <Link href="/profile" className="w-9 h-9 rounded-full bg-[#c8102e] flex items-center justify-center font-bold text-sm">{store.user.name[0].toUpperCase()}</Link> : <Link href="/auth/login" className="hidden sm:inline-block bg-white text-black px-4 py-2 font-cond text-[13px] tracking-[.16em] uppercase">Sign in</Link>}
        <button onClick={()=>setOpen(!open)} className="lg:hidden text-2xl leading-none" aria-label="Menu">☰</button>
      </div>
      {open && <div className="lg:hidden border-t border-white/10 px-4 py-4 flex flex-col gap-3">{LINKS.map(([l,h])=><Link key={l} href={h} onClick={()=>setOpen(false)} className="font-cond tracking-[.16em] uppercase text-white/80">{l}</Link>)}<Link href="/auth/login" className="font-cond tracking-[.16em] uppercase">Sign in</Link><Link href="/admin" className="font-cond tracking-[.16em] uppercase text-white/50">Admin</Link><Link href="/studio" className="font-cond tracking-[.16em] uppercase text-white/50">Creator Studio</Link></div>}
    </header>
  );
}
export function Footer() {
  return (<footer className="bg-[#0a0a0a] text-white/60 mt-0">
    <div className="max-w-7xl mx-auto px-4 py-12 grid sm:grid-cols-4 gap-8">
      <div><Logo /><p className="text-sm mt-4 leading-relaxed">A premium home for manga, manhwa, manhua and novels. Read in cinematic, classic or novel mode — wherever you are.</p></div>
      <div><div className="eyebrow text-white mb-4">Read</div><div className="flex flex-col gap-2 text-sm"><Link href="/browse?type=manga">Manga</Link><Link href="/browse?type=manhwa">Manhwa</Link><Link href="/browse?type=manhua">Manhua</Link><Link href="/browse?type=novel">Novels</Link></div></div>
      <div><div className="eyebrow text-white mb-4">Discover</div><div className="flex flex-col gap-2 text-sm"><Link href="/latest">Latest Updates</Link><Link href="/genres">Genres</Link><Link href="/search">Search</Link><Link href="/library">My Library</Link></div></div>
      <div><div className="eyebrow text-white mb-4">Create</div><div className="flex flex-col gap-2 text-sm"><Link href="/studio">Creator Studio</Link><Link href="/admin">Admin Dashboard</Link><Link href="/about">About</Link><Link href="/terms">Terms &amp; Privacy</Link></div></div>
    </div>
    <div className="border-t border-white/10 py-5 text-center text-xs">© 2026 KAYO. Original platform design. All series are original seed works for demonstration — creators retain rights to their own work.</div>
  </footer>);
}
