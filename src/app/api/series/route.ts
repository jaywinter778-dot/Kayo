import { NextResponse } from 'next/server';
import { searchSeries } from '@/lib/data';
export async function GET(req: Request){
  const u = new URL(req.url);
  const list = searchSeries(u.searchParams.get('q')||'', u.searchParams.get('type')||'all', u.searchParams.get('genre')||'All', u.searchParams.get('status')||'All', u.searchParams.get('sort')||'popular');
  return NextResponse.json({ count: list.length, series: list.map(s=>({ slug:s.slug, title:s.title, type:s.type, status:s.status, author:s.author, rating:s.rating, views:s.views, genres:s.genres, chapters:s.chapters.length })) });
}
