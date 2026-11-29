'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStoreSafe } from '@/lib/store';
export default function Register(){
  const store = useStoreSafe(); const router = useRouter();
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [role,setRole]=useState<'reader'|'creator'>('reader'); const [err,setErr]=useState('');
  const submit=(e:React.FormEvent)=>{ e.preventDefault(); if(!name.trim()||!email.includes('@')||password.length<6){ setErr('Fill in a name, a valid email and a password of at least 6 characters.'); return; } store?.login(email,name,role); router.push(role==='creator'?'/studio':'/library'); };
  return (<div className="max-w-md mx-auto px-4 py-14"><div className="eyebrow text-[#c8102e]">Join Kayo</div><h1 className="font-display font-black text-[36px] uppercase mt-2">Create account</h1><form onSubmit={submit} className="mt-6 flex flex-col gap-4"><input value={name} onChange={e=>setName(e.target.value)} placeholder="Display name" className="border-2 border-black px-4 py-3 bg-white" /><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border-2 border-black px-4 py-3 bg-white" /><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password (min. 6 characters)" className="border-2 border-black px-4 py-3 bg-white" /><label className="text-sm">I am joining as <select value={role} onChange={e=>setRole(e.target.value as any)} className="border-2 border-black px-2 py-2 bg-white ml-2"><option value="reader">Reader</option><option value="creator">Creator</option></select></label>{err && <p className="text-[#c8102e] text-sm">{err}</p>}<button className="btn-blood">Create account</button></form><p className="text-sm mt-5">Already have an account? <Link href="/auth/login" className="underline font-semibold">Sign in</Link></p><p className="text-xs text-neutral-400 mt-4">By registering you agree to publish only work you own or have permission to distribute. See <Link href="/terms" className="underline">Terms</Link>.</p></div>);
}
