import { NextResponse } from 'next/server';
import { SERIES } from '@/lib/data';
export async function GET(){ return NextResponse.json({ status:'ok', series: SERIES.length, chapters: SERIES.reduce((a,s)=>a+s.chapters.length,0), mode: process.env.NEXT_PUBLIC_SUPABASE_URL ? 'supabase' : 'demo-local', timestamp: new Date().toISOString() }); }
