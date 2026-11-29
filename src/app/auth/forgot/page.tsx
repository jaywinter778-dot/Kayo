'use client';
import { useState } from 'react';
export default function Forgot(){
  const [email,setEmail]=useState(''); const [done,setDone]=useState(false);
  return (<div className="max-w-md mx-auto px-4 py-14"><h1 className="font-display font-black text-[36px] uppercase">Reset password</h1>{done ? <p className="mt-4 bg-green-50 border-2 border-black p-4">If an account exists for <b>{email}</b>, a reset link has been sent. In demo-local mode, use the admin demo login instead.</p> : <form onSubmit={e=>{e.preventDefault(); setDone(true);}} className="mt-6 flex flex-col gap-4"><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border-2 border-black px-4 py-3 bg-white" /><button className="btn-blood">Send reset link</button></form>}</div>);
}
