import React, { useEffect, useState } from 'react';
import api, { setToken } from '../services/api';
import AdminPanel from './AdminPanel';

type Sweet = { id:number; name:string; category:string; price:string | number; quantity:number };

export default function Dashboard({ token, user, onLogout }:{ token:string|null; user:any; onLogout:()=>void }) {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [q,setQ] = useState('');

  useEffect(()=>{
    setToken(token);
    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[token]);

  async function load() {
    const params = q ? { name: q } : {};
    const res = await api.get('/sweets/search', { params });
    setSweets(res.data);
  }

  async function purchase(id:number) {
    await api.post(`/sweets/${id}/purchase`);
    await load();
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="text-lg">Welcome {user?.email || '(authed)'} {user?.role && `• ${user.role}`}</div>
        <button className="underline" onClick={onLogout}>Logout</button>
      </div>

      <div className="flex gap-2">
        <input placeholder="Search by name..." className="border p-2 rounded flex-1" value={q} onChange={e=>setQ(e.target.value)} />
        <button className="px-4 py-2 rounded bg-black text-white" onClick={load}>Search</button>
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        {sweets.map(s => (
          <div key={s.id} className="bg-white rounded-xl shadow p-4">
            <div className="font-semibold">{s.name}</div>
            <div className="text-sm text-gray-600">{s.category}</div>
            <div className="mt-2">₹ {typeof s.price === 'string' ? parseFloat(s.price).toFixed(2) : s.price}</div>
            <div className="text-sm">In stock: {s.quantity}</div>
            <button disabled={s.quantity===0} className="mt-2 px-3 py-1 rounded bg-black text-white disabled:bg-gray-300" onClick={()=>purchase(s.id)}>
              {s.quantity===0 ? 'Sold Out' : 'Purchase'}
            </button>
          </div>
        ))}
      </div>

      {user?.role === 'ADMIN' && (
        <div className="mt-8">
          <AdminPanel />
        </div>
      )}
    </div>
  );
}