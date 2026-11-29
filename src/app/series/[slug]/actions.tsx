'use client';
import Link from 'next/link';
import { useStoreSafe } from '@/lib/store';
export default function SeriesActions({ slug, firstChapter, mode }: { slug: string; firstChapter: number; mode: string }) {
  const store = useStoreSafe();
  const bookmarked = store?.bookmarks.includes(slug); const fav = store?.favourites.includes(slug);
  const last = store?.history.find(h=>h.slug===slug);
  return (<div className="flex flex-wrap gap-3 mt-7">
    <Link href={`/read/${slug}/${last?last.chapter:firstChapter}?mode=${mode}`} className="btn-blood">{last?`Continue — Ch. ${last.chapter}`:'Start Reading'}</Link>
    <button onClick={()=>store?.toggleBookmark(slug)} className="btn-ghost">{bookmarked?'✓ Bookmarked':'＋ Bookmark'}</button>
    <button onClick={()=>store?.toggleFav(slug)} className="btn-ghost">{fav?'♥ Favourite':'♡ Favourite'}</button>
  </div>);
}
