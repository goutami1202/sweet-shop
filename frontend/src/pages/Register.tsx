import React, { useState } from 'react';
import api from '../services/api';

export default function Register({ onSwitch }:{ onSwitch:()=>void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api.post('/auth/register', { email, password });
      setDone(true);
    } catch (err:any) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  }

  if (done) return (
    <div className="bg-white p-4 rounded-xl shadow space-y-3">
      <div className="text-green-700">Registration successful. Please login.</div>
      <button className="underline" onClick={onSwitch}>Go to login</button>
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-3 bg-white p-4 rounded-xl shadow">
      <div className="text-xl font-semibold">Register</div>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <input className="border p-2 rounded w-full" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" className="border p-2 rounded w-full" placeholder="Password (8+ chars)" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="px-4 py-2 rounded bg-black text-white">Create account</button>
    </form>
  );
}