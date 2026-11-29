import { searchSeries } from '@/lib/data';
import SeriesCard from '@/components/SeriesCard';
export default async function GenrePage({ params }: { params: Promise<{ genre: string }> }){
  const { genre } = await params; const name = decodeURIComponent(genre); const list = searchSeries('', 'all', name);
  return (<div className="max-w-7xl mx-auto px-4 py-10"><div className="eyebrow text-[#c8102e]">Genre</div><h1 className="font-display font-black text-[42px] uppercase mt-2">{name}</h1><p className="text-neutral-500 mt-2">{list.length} series</p><div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 mt-8">{list.map(s=><SeriesCard key={s.id} s={s} />)}</div></div>);
}
