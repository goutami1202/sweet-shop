import React, { useEffect, useState } from 'react';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [view, setView] = useState<'login'|'register'|'dashboard'>('login');

  useEffect(() => {
    const t = localStorage.getItem('token');
    const u = localStorage.getItem('user');
    if (t) setToken(t);
    if (u) setUser(JSON.parse(u));
    if (t) setView('dashboard');
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">🍬 Sweet Shop</h1>
        {view === 'login' && <Login onLoggedIn={(tok, usr)=>{localStorage.setItem('token', tok); localStorage.setItem('user', JSON.stringify(usr)); setToken(tok); setUser(usr); setView('dashboard')}} onSwitch={()=>setView('register')} />}
        {view === 'register' && <Register onSwitch={()=>setView('login')} />}
        {view === 'dashboard' && <Dashboard token={token} user={user} onLogout={()=>{localStorage.removeItem('token'); localStorage.removeItem('user'); setToken(null); setUser(null); setView('login')}} />}
      </div>
    </div>
  );
}