import React, { useEffect, useState } from 'react';
import api from '../services/api';

type Sweet = { id:number; name:string; category:string; price:number; quantity:number };

export default function AdminPanel() {
  const [list, setList] = useState<Sweet[]>([]);
  const [form, setForm] = useState({ name:'', category:'', price:0, quantity:0 });
  const [edit, setEdit] = useState<Sweet | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  async function load() {
    const res = await api.get('/sweets');
    setList(res.data.map((s:any)=> ({...s, price: Number(s.price)})));
  }

  useEffect(()=>{ load(); }, []);

  async function create(e:React.FormEvent) {
    e.preventDefault();
    await api.post('/sweets', form);
    setForm({ name:'', category:'', price:0, quantity:0 });
    setMsg('Created');
    await load();
  }

  async function update(e:React.FormEvent) {
    e.preventDefault();
    if (!edit) return;
    const { id, ...data } = edit;
    await api.put(`/sweets/${id}`, data);
    setEdit(null);
    setMsg('Updated');
    await load();
  }

  async function del(id:number) {
    await api.delete(`/sweets/${id}`);
    setMsg('Deleted');
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="text-2xl font-semibold">Admin Panel</div>
      {msg && <div className="text-green-700">{msg}</div>}

      <form onSubmit={create} className="bg-white p-4 rounded-xl shadow space-y-2">
        <div className="font-medium">Create Sweet</div>
        <div className="grid md:grid-cols-4 gap-2">
          <input className="border p-2 rounded" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input className="border p-2 rounded" placeholder="Category" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} />
          <input className="border p-2 rounded" type="number" step="0.01" placeholder="Price" value={form.price} onChange={e=>setForm({...form, price:Number(e.target.value)})} />
          <input className="border p-2 rounded" type="number" placeholder="Quantity" value={form.quantity} onChange={e=>setForm({...form, quantity:Number(e.target.value)})} />
        </div>
        <button className="px-3 py-2 rounded bg-black text-white">Create</button>
      </form>

      <div className="grid md:grid-cols-2 gap-3">
        {list.map(s => (
          <div key={s.id} className="bg-white rounded-xl shadow p-4 space-y-2">
            {edit?.id === s.id ? (
              <form onSubmit={update} className="space-y-2">
                <input className="border p-2 rounded w-full" value={edit.name} onChange={e=>setEdit({...edit!, name:e.target.value})} />
                <input className="border p-2 rounded w-full" value={edit.category} onChange={e=>setEdit({...edit!, category:e.target.value})} />
                <input className="border p-2 rounded w-full" type="number" step="0.01" value={edit.price} onChange={e=>setEdit({...edit!, price:Number(e.target.value)})} />
                <input className="border p-2 rounded w-full" type="number" value={edit.quantity} onChange={e=>setEdit({...edit!, quantity:Number(e.target.value)})} />
                <div className="flex gap-2">
                  <button className="px-3 py-1 rounded bg-black text-white" type="submit">Save</button>
                  <button className="px-3 py-1 rounded bg-gray-300" type="button" onClick={()=>setEdit(null)}>Cancel</button>
                </div>
              </form>
            ) : (
              <>
                <div className="font-semibold">{s.name}</div>
                <div className="text-sm text-gray-600">{s.category}</div>
                <div>₹ {s.price.toFixed(2)} • Stock: {s.quantity}</div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 rounded bg-black text-white" onClick={()=>setEdit(s)}>Edit</button>
                  <button className="px-3 py-1 rounded bg-red-600 text-white" onClick={()=>del(s.id)}>Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
