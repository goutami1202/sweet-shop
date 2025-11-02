import React, { useState } from 'react';
import api, { setToken } from '../services/api';

export default function Login({ onLoggedIn, onSwitch }:{ onLoggedIn:(t:string,u:any)=>void; onSwitch:()=>void }) {
  const [email, setEmail] = useState('admin@sweet.shop');
  const [password, setPassword] = useState('Admin@1234');
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      setToken(res.data.token); 
      onLoggedIn(res.data.token, res.data.user);
    } catch (err:any) {
      setError(err.response?.data?.error || 'Login failed');
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3 bg-white p-4 rounded-xl shadow">
      <div className="text-xl font-semibold">Login</div>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <input className="border p-2 rounded w-full" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" className="border p-2 rounded w-full" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="px-4 py-2 rounded bg-black text-white">Sign in</button>
      <div className="text-sm">No account? <button type="button" className="underline" onClick={onSwitch}>Register</button></div>
    </form>
  );
}