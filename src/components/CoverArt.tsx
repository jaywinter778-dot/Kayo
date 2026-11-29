import type { Series } from '@/lib/data';
// Original generative cover art — SVG motifs + halftone + typography, no copied artwork.
export function Motif({ motif, color, className }: { motif: string; color: string; className?: string }) {
  const common = { className, fill: 'none', stroke: color, strokeWidth: 2, viewBox: '0 0 100 100' } as any;
  if (motif === 'moon') return (<svg {...common}><circle cx="50" cy="42" r="26" fill={color} stroke="none" opacity=".9"/><path d="M20 78 Q50 62 80 78 M30 88 Q50 76 70 88" /><circle cx="72" cy="22" r="2" fill={color} stroke="none"/><circle cx="24" cy="28" r="1.5" fill={color} stroke="none"/></svg>);
  if (motif === 'flame') return (<svg {...common}><path d="M50 12 C62 30 74 38 74 56 A24 24 0 1 1 26 56 C26 40 38 32 50 12 Z" fill={color} stroke="none"/><path d="M50 48 C56 56 60 60 60 68 A10 10 0 1 1 40 68 C40 60 44 56 50 48 Z" fill="#0a0a0a" stroke="none" opacity=".35"/></svg>);
  if (motif === 'temple') return (<svg {...common}><path d="M12 38 L50 18 L88 38 M18 38 V82 M82 38 V82 M30 38 V82 M70 38 V82 M50 38 V82 M8 82 H92 M14 50 H86" /><circle cx="50" cy="30" r="4" fill={color} stroke="none"/></svg>);
  if (motif === 'lotus') return (<svg {...common}><path d="M50 18 C58 34 58 48 50 62 C42 48 42 34 50 18 Z M28 30 C40 38 46 50 46 62 C34 58 26 46 28 30 Z M72 30 C60 38 54 50 54 62 C66 58 74 46 72 30 Z M12 48 C26 52 38 58 44 66 C30 68 16 60 12 48 Z M88 48 C74 52 62 58 56 66 C70 68 84 60 88 48 Z" fill={color} stroke="none" opacity=".9"/></svg>);
  if (motif === 'city') return (<svg {...common}><path d="M14 88 V46 H26 V88 M30 88 V30 H46 V88 M50 88 V52 H64 V88 M68 88 V38 H86 V88 M10 88 H90" /><circle cx="76" cy="20" r="6" fill={color} stroke="none"/></svg>);
  if (motif === 'sword') return (<svg {...common}><path d="M50 8 L56 26 L50 82 L44 26 Z M38 82 H62 M30 88 H70" fill={color} stroke="none"/><path d="M20 40 L36 34 M80 40 L64 34" /></svg>);
  if (motif === 'crown') return (<svg {...common}><path d="M18 72 L14 34 L34 50 L50 24 L66 50 L86 34 L82 72 Z" fill={color} stroke="none"/><circle cx="50" cy="80" r="3" fill={color} stroke="none"/></svg>);
  if (motif === 'fox') return (<svg {...common}><path d="M22 70 L20 26 L38 42 L50 30 L62 42 L80 26 L78 70 Q50 84 22 70 Z" fill={color} stroke="none"/><circle cx="38" cy="56" r="2.5" fill="#0a0a0a" stroke="none"/><circle cx="62" cy="56" r="2.5" fill="#0a0a0a" stroke="none"/></svg>);
  if (motif === 'stars') return (<svg {...common}><path d="M50 14 L54 36 L76 36 L58 50 L64 72 L50 58 L36 72 L42 50 L24 36 L46 36 Z" fill={color} stroke="none"/><circle cx="82" cy="20" r="2" fill={color} stroke="none"/><circle cx="18" cy="24" r="2" fill={color} stroke="none"/></svg>);
  if (motif === 'library') return (<svg {...common}><path d="M18 78 V26 Q50 14 82 26 V78 M18 78 H82 M30 26 V66 M50 22 V66 M70 26 V66" /></svg>);
  if (motif === 'food') return (<svg {...common}><circle cx="50" cy="50" r="30" fill={color} stroke="none"/><path d="M32 50 A18 18 0 0 1 68 50" stroke="#0a0a0a" strokeWidth="3"/><circle cx="42" cy="44" r="2" fill="#0a0a0a" stroke="none"/><circle cx="58" cy="44" r="2" fill="#0a0a0a" stroke="none"/></svg>);
  if (motif === 'shrine') return (<svg {...common}><path d="M10 36 Q50 14 90 36 M18 36 V78 M82 36 V78 M50 36 V78 M8 78 H92 M24 52 H76" /></svg>);
  return (<svg {...common}><circle cx="50" cy="50" r="28" fill={color} stroke="none" opacity=".85"/><path d="M28 78 Q50 60 72 78" /></svg>);
}
export default function CoverArt({ series, className = '' }: { series: Pick<Series, 'title' | 'palette' | 'type'>; className?: string }) {
  const p = series.palette; const isDark = p.bg === '#0a0a0a' || p.bg === '#111111' || p.bg.startsWith('#0') || p.bg.startsWith('#1') || p.bg.startsWith('#2') || p.bg.startsWith('#3') || p.bg.startsWith('#4') || p.bg.startsWith('#8');
  const fg = isDark ? '#f7f3ec' : '#111111';
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: p.bg }}>
      <div className="absolute inset-0 halftone-w opacity-20" />
      <div className="absolute -right-6 -top-6 w-32 h-32 opacity-90"><Motif motif={p.motif} color={p.accent} className="w-full h-full" /></div>
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="eyebrow mb-2" style={{ color: p.accent }}>{series.type.toUpperCase()}</div>
        <div className="font-display font-black leading-[.95] text-[22px] uppercase" style={{ color: fg }}>{series.title}</div>
        <div className="mt-2 h-[3px] w-10" style={{ background: p.accent }} />
      </div>
      <div className="absolute top-3 left-3 font-display italic text-[13px]" style={{ color: fg, opacity: .85 }}>Kayo</div>
    </div>
  );
}
