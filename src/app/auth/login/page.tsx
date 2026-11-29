'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStoreSafe } from '@/lib/store';
export default function Login(){
  const store = useStoreSafe(); const router = useRouter();
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [err,setErr]=useState('');
  const submit=(e:React.FormEvent)=>{ e.preventDefault(); if(!email.includes('@')||password.length<6){ setErr('Enter a valid email and a password of at least 6 characters.'); return; } const role = email==='owner@kayo.in' ? 'admin' as const : 'reader' as const; store?.login(email, undefined, role); router.push('/library'); };
  return (<div className="max-w-md mx-auto px-4 py-14"><div className="eyebrow text-[#c8102e]">Welcome back</div><h1 className="font-display font-black text-[36px] uppercase mt-2">Sign in</h1><p className="text-sm text-neutral-500 mt-2">Demo-local auth until Supabase is connected. Admin demo: <b>owner@kayo.in</b> / <b>Kayo123</b></p><form onSubmit={submit} className="mt-6 flex flex-col gap-4"><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border-2 border-black px-4 py-3 bg-white" /><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="border-2 border-black px-4 py-3 bg-white" />{err && <p className="text-[#c8102e] text-sm">{err}</p>}<button className="btn-blood">Sign in</button></form><p className="text-sm mt-5">No account? <Link href="/auth/register" className="underline font-semibold">Create one</Link> · <Link href="/auth/forgot" className="underline">Forgot password?</Link></p></div>);
}
