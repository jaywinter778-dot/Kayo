import type { Panel, Series } from '@/lib/data';
import { Motif } from './CoverArt';
// Original generative panel art — silhouettes, motifs, halftone and ink hatching. No copied artwork.
function HoodedFigure({ color }: { color: string }) {
  return (<svg viewBox="0 0 200 260" className="h-full w-auto mx-auto" fill={color}><path d="M100 18 C122 18 136 38 136 62 C136 78 130 90 122 98 L138 112 L150 250 L50 250 L62 112 L78 98 C70 90 64 78 64 62 C64 38 78 18 100 18 Z" /><path d="M88 62 Q100 52 112 62 Q106 78 100 78 Q94 78 88 62 Z" fill="#0a0a0a" opacity=".55"/><path d="M70 120 L130 120 L142 250 L58 250 Z" opacity=".85"/></svg>);
}
function PanelArt({ panel, series }: { panel: Panel; series: Series }) {
  const p = series.palette; const accent = p.accent;
  if (panel.kind === 'hero') return (
    <div className="relative bg-[#0a0a0a] text-white overflow-hidden" style={{ minHeight: 420 }}>
      <div className="absolute inset-0 halftone-w opacity-15" />
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-44 opacity-90"><Motif motif={panel.motif || p.motif} color={accent} className="w-full h-full" /></div>
      <div className="absolute bottom-0 inset-x-0 flex justify-center"><div className="h-[300px]"><HoodedFigure color="#f7f3ec" /></div></div>
      <div className="absolute bottom-6 inset-x-0 text-center px-6"><div className="eyebrow text-[#c8102e]">Chapter opens</div><div className="font-display font-black text-[28px] uppercase mt-2">{panel.caption || series.title}</div></div>
    </div>);
  if (panel.kind === 'wide') return (
    <div className="relative bg-white overflow-hidden" style={{ minHeight: 260 }}>
      <div className="absolute inset-0 halftone opacity-10" />
      <div className="flex items-end justify-between px-6 py-6 h-full relative"><div className="w-40"><Motif motif="city" color="#111" className="w-full h-full" /></div><div className="font-display italic text-[20px]">{panel.caption || 'The city wakes'}</div><div className="w-24"><Motif motif={p.motif} color={accent} className="w-full h-full" /></div></div>
    </div>);
  if (panel.kind === 'tall') return (
    <div className="relative bg-[#f7f3ec] overflow-hidden flex" style={{ minHeight: 460 }}>
      <div className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-black/10" />
      <div className="flex-1 flex items-end justify-center"><div className="h-[380px]"><HoodedFigure color="#111" /></div></div>
      <div className="flex-1 p-6 flex flex-col justify-between"><span className="eyebrow">{panel.caption || 'The wanderer'}</span><span className="font-display italic text-[18px] leading-snug">Bare feet on cold ground.<br/>No road. Only mist.</span><span className="text-xs tracking-widest">— KAYO —</span></div>
    </div>);
  if (panel.kind === 'red') return (
    <div className="relative overflow-hidden text-white flex items-center justify-center text-center px-8 py-16" style={{ background: '#c8102e', minHeight: 360 }}>
      <div className="absolute inset-0 halftone-w opacity-15" />
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-20 opacity-80"><Motif motif={panel.motif || p.motif} color="#fff" className="w-full h-full" /></div>
      <p className="font-display font-black text-[26px] sm:text-[32px] leading-tight uppercase relative">{panel.text}</p>
    </div>);
  if (panel.kind === 'black') return (
    <div className="bg-black text-white text-center py-20 px-8 relative overflow-hidden"><div className="absolute inset-x-0 top-0 h-10 ink-line opacity-40" /><p className="font-display italic text-[26px]">{panel.text || 'To be continued —'}</p><p className="eyebrow text-[#c8102e] mt-4">{series.title}</p></div>);
  return (
    <div className="relative bg-white overflow-hidden flex items-center justify-center py-10" style={{ minHeight: 280 }}>
      <div className="absolute inset-0 halftone opacity-[.07]" />
      <div className="w-36 relative"><Motif motif={panel.motif || p.motif} color={accent} className="w-full h-full" /></div>
      {panel.caption && <div className="absolute bottom-4 inset-x-0 text-center font-cond tracking-[.2em] uppercase text-[12px]">{panel.caption}</div>}
    </div>);
}
export function CinematicPanel({ panel, series }: { panel: Panel; series: Series }) {
  if (panel.kind === 'narrative') return (<div className="my-8 px-4"><div className="narrative-card max-w-xl mx-auto">{panel.text}</div></div>);
  if (panel.kind === 'dialogue') return (<div className="my-10 px-6 flex flex-col items-center"><div className="speech max-w-md text-center">{panel.text}</div>{panel.speaker && <div className="mt-5 text-xs tracking-[.25em] uppercase text-neutral-500">— {panel.speaker} —</div>}</div>);
  if (panel.kind === 'quote') return (<div className="my-10 text-center px-6"><p className="font-display italic text-[26px] leading-snug max-w-xl mx-auto">“{panel.text}”</p></div>);
  const width = panel.width === 'narrow' ? 'max-w-md' : panel.width === 'half' ? 'max-w-2xl' : 'max-w-4xl';
  return (<div className={`my-6 px-0 sm:px-4 ${width} mx-auto w-full`}><div className="panel-frame fade-up"><PanelArt panel={panel} series={series} /></div></div>);
}
export function ClassicPage({ n, series }: { n: number; series: Series }) {
  const motifs = ['moon','city','temple','lotus','flame','stars'] as const;
  const motif = motifs[n % motifs.length];
  return (
    <div className="panel-frame bg-white max-w-[720px] mx-auto w-full my-6">
      <div className="flex items-center justify-between px-4 py-2 border-b-2 border-black text-[11px] font-cond tracking-[.2em] uppercase"><span>{series.title}</span><span>Page {n}</span></div>
      <div className="relative bg-[#f7f3ec] min-h-[420px] sm:min-h-[560px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 halftone opacity-[.06]" />
        <div className="grid grid-cols-2 gap-4 p-6 w-full max-w-[560px]">
          <div className="border-2 border-black bg-white p-4 min-h-[200px] flex flex-col justify-between"><Motif motif={motif} color={series.palette.accent} className="w-20 h-20" /><p className="font-display italic text-sm">Panel {n}.1 — the story moves.</p></div>
          <div className="border-2 border-black bg-black text-white p-4 min-h-[200px] flex flex-col justify-between"><div className="h-[110px] flex items-end justify-center"><HoodedFigure color="#f7f3ec" /></div><p className="text-xs tracking-widest uppercase">Silence, then footsteps.</p></div>
          <div className="col-span-2 border-2 border-black bg-white p-4"><div className="speech inline-block text-sm">“We keep going. That is the whole story.”</div><p className="text-xs text-neutral-500 mt-4">— Chapter art, generated for KAYO</p></div>
        </div>
      </div>
      <div className="px-4 py-2 border-t-2 border-black text-center text-[11px] tracking-[.25em] uppercase text-neutral-500">KAYO · {series.title} · {n}</div>
    </div>);
}
