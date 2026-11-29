'use client';
import Link from 'next/link';
import { useStoreSafe } from '@/lib/store';
export default function Profile(){
  const store = useStoreSafe();
  if(!store?.user) return (<div className="max-w-md mx-auto px-4 py-16 text-center"><h1 className="font-display font-black text-3xl uppercase">Not signed in</h1><p className="text-neutral-500 mt-3">Sign in to see your profile, library and reading stats.</p><Link href="/auth/login" className="btn-blood inline-block mt-6">Sign in</Link></div>);
  const u = store.user;
  return (<div className="max-w-3xl mx-auto px-4 py-10"><h1 className="font-display font-black text-[36px] uppercase">Hello, {u.name}</h1><p className="text-neutral-500">{u.email} · Role: {u.role}</p><div className="grid sm:grid-cols-3 gap-4 mt-8"><div className="border-2 border-black bg-white p-5"><div className="font-display font-black text-3xl">{store.history.length}</div><div className="text-sm text-neutral-500">Chapters read</div></div><div className="border-2 border-black bg-white p-5"><div className="font-display font-black text-3xl">{store.bookmarks.length}</div><div className="text-sm text-neutral-500">Bookmarks</div></div><div className="border-2 border-black bg-white p-5"><div className="font-display font-black text-3xl">{store.favourites.length}</div><div className="text-sm text-neutral-500">Favourites</div></div></div><div className="flex gap-3 mt-8"><Link href="/library" className="btn-ink">My Library</Link>{u.role==='admin' && <Link href="/admin" className="btn-blood">Admin Dashboard</Link>}{u.role==='creator' && <Link href="/studio" className="btn-blood">Creator Studio</Link>}<button onClick={()=>store.logout()} className="btn-ghost">Log out</button></div></div>);
}
