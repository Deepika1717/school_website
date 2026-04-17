'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { parentFetch } from '@/lib/api';

export default function ParentDashboard() {
  const [user, setUser] = useState(null);
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [results, setResults] = useState([]);
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem('edvora_user');
    if (!stored) { router.push('/auth/login'); return; }
    const u = JSON.parse(stored);
    if (u.role !== 'PARENT') { router.push('/'); return; }
    setUser(u);
    setLoading(true);
    parentFetch('/students').then(s => {
      const list = Array.isArray(s) ? s : [];
      setStudents(list);
      if (list.length > 0) setSelected(list[0]);
    }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selected) return;
    Promise.all([
      parentFetch(`/students/${selected.id}/attendance`),
      parentFetch(`/students/${selected.id}/results`),
    ]).then(([a, r]) => {
      setAttendance(Array.isArray(a) ? a : []);
      setResults(Array.isArray(r) ? r : []);
    });
  }, [selected]);

  const logout = () => { localStorage.removeItem('edvora_token'); localStorage.removeItem('edvora_user'); router.push('/'); };

  const presentCount = attendance.filter(a => a.status === 'PRESENT').length;
  const pct = attendance.length > 0 ? Math.round((presentCount / attendance.length) * 100) : 0;
  const avg = results.length > 0 ? (results.reduce((s, r) => s + parseFloat(r.marks || 0), 0) / results.length).toFixed(1) : 0;

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="w-60 bg-primary text-white flex-shrink-0 hidden lg:flex flex-col">
        <div className="p-6 border-b border-white/10"><div className="font-bold text-lg">Parent Portal</div><div className="text-accent text-xs mt-1">{user.name}</div></div>
        <nav className="flex-1 p-4 space-y-1">
          {[{ key: 'overview', label: '📊 Overview' }, { key: 'attendance', label: '✅ Attendance' }, { key: 'results', label: '📊 Results' }].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${tab === t.key ? 'bg-secondary text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}>{t.label}</button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10"><button onClick={logout} className="text-white/60 hover:text-white text-sm px-4 py-2 w-full text-left">🚪 Logout</button></div>
      </aside>

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <div><h1 className="text-2xl font-bold text-primary">Parent Dashboard</h1><p className="text-text-light text-sm">Welcome, {user.name}</p></div>
          {students.length > 1 && (
            <select className="form-select w-48" value={selected?.id} onChange={e => setSelected(students.find(s => s.id == e.target.value))}>
              {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          )}
        </div>

        {loading && <div className="text-text-light animate-pulse">Loading...</div>}

        {students.length === 0 && !loading && (
          <div className="card text-center py-16">
            <div className="text-5xl mb-4">👪</div>
            <h3 className="font-bold text-primary text-xl mb-2">No linked students</h3>
            <p className="text-text-light text-sm">Ask the admin to link your child's account to this parent profile.</p>
          </div>
        )}

        {selected && (
          <>
            {/* Student card */}
            <div className="card mb-6 flex items-center gap-5">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">{selected.name?.[0]}</div>
              <div>
                <h2 className="text-xl font-bold text-primary">{selected.name}</h2>
                <div className="text-text-light text-sm">{selected.email}</div>
                <div className="flex gap-2 mt-2">
                  <span className="badge-blue">{selected.student_id}</span>
                  {selected.class && <span className="badge-blue">Class {selected.class} – {selected.section}</span>}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[{ label: 'Attendance', value: `${pct}%`, icon: '✅' }, { label: 'Days Recorded', value: attendance.length, icon: '📅' }, { label: 'Subjects', value: results.length, icon: '📚' }, { label: 'Avg Marks', value: avg, icon: '🏆' }].map(c => (
                <div key={c.label} className="card"><div className="text-2xl mb-1">{c.icon}</div><div className="text-2xl font-bold text-primary">{c.value}</div><div className="text-text-light text-xs">{c.label}</div></div>
              ))}
            </div>

            {tab === 'overview' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="card">
                  <h3 className="font-bold text-primary mb-4">Recent Attendance</h3>
                  {attendance.slice(0, 5).map(a => (
                    <div key={a.id} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm text-text-dark">{new Date(a.date).toLocaleDateString('en-IN')}</span>
                      <span className={`badge ${a.status === 'PRESENT' ? 'badge-green' : a.status === 'ABSENT' ? 'badge-red' : 'badge-blue'}`}>{a.status}</span>
                    </div>
                  ))}
                </div>
                <div className="card">
                  <h3 className="font-bold text-primary mb-4">Results Summary</h3>
                  {results.map(r => (
                    <div key={r.id} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm text-text-dark">{r.subject}</span>
                      <span className={`font-bold text-sm ${parseFloat(r.marks) >= 75 ? 'text-green-600' : parseFloat(r.marks) >= 50 ? 'text-secondary' : 'text-red-500'}`}>{r.marks}/100</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'attendance' && (
              <div className="card">
                <h3 className="font-bold text-primary mb-5">Full Attendance History — <span className={pct >= 75 ? 'text-green-600' : 'text-red-500'}>{pct}%</span></h3>
                <div className="overflow-auto max-h-96">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 sticky top-0"><tr>{['Date', 'Status'].map(h => <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-text-light uppercase">{h}</th>)}</tr></thead>
                    <tbody className="divide-y divide-gray-100">{attendance.map(a => (
                      <tr key={a.id}><td className="px-5 py-3">{new Date(a.date).toLocaleDateString('en-IN')}</td><td className="px-5 py-3"><span className={`badge ${a.status === 'PRESENT' ? 'badge-green' : a.status === 'ABSENT' ? 'badge-red' : 'badge-blue'}`}>{a.status}</span></td></tr>
                    ))}</tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === 'results' && (
              <div className="card">
                <h3 className="font-bold text-primary mb-5">Exam Results</h3>
                <div className="space-y-3">
                  {results.map(r => {
                    const pct = parseFloat(r.marks);
                    const color = pct >= 75 ? 'bg-green-500' : pct >= 50 ? 'bg-secondary' : 'bg-red-500';
                    return (
                      <div key={r.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="flex-1"><div className="font-semibold text-primary text-sm">{r.subject}</div><div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden"><div className={`h-2 rounded-full ${color}`} style={{ width: `${Math.min(pct, 100)}%` }} /></div></div>
                        <div className={`text-lg font-bold ${pct >= 75 ? 'text-green-600' : pct >= 50 ? 'text-secondary' : 'text-red-500'}`}>{r.marks}/100</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
