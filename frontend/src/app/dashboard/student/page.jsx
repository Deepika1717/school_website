'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { studentFetch } from '@/lib/api';

export default function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('profile');
  const [profile, setProfile] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [results, setResults] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem('edvora_user');
    if (!stored) { router.push('/auth/login'); return; }
    const u = JSON.parse(stored);
    if (u.role !== 'STUDENT') { router.push('/'); return; }
    setUser(u);
    setLoading(true);
    Promise.all([
      studentFetch('/profile'),
      studentFetch('/attendance'),
      studentFetch('/results'),
      studentFetch('/timetable'),
    ]).then(([p, a, r, t]) => {
      setProfile(p);
      setAttendance(Array.isArray(a) ? a : []);
      setResults(Array.isArray(r) ? r : []);
      setTimetable(Array.isArray(t) ? t : []);
    }).finally(() => setLoading(false));
  }, []);

  const logout = () => { localStorage.removeItem('edvora_token'); localStorage.removeItem('edvora_user'); router.push('/'); };

  const presentCount = attendance.filter(a => a.status === 'PRESENT').length;
  const attendancePct = attendance.length > 0 ? Math.round((presentCount / attendance.length) * 100) : 0;
  const avgMarks = results.length > 0 ? (results.reduce((s, r) => s + parseFloat(r.marks || 0), 0) / results.length).toFixed(1) : 0;

  if (!user) return null;

  const tabs = [{ key: 'profile', label: '👤 Profile' }, { key: 'attendance', label: '✅ Attendance' }, { key: 'results', label: '📊 Results' }, { key: 'timetable', label: '📅 Timetable' }];

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="w-60 bg-primary text-white flex-shrink-0 hidden lg:flex flex-col">
        <div className="p-6 border-b border-white/10"><div className="font-bold text-lg">Student Portal</div><div className="text-accent text-xs mt-1">{user.name}</div></div>
        <nav className="flex-1 p-4 space-y-1">
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${tab === t.key ? 'bg-secondary text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}>{t.label}</button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10"><button onClick={logout} className="text-white/60 hover:text-white text-sm px-4 py-2 w-full text-left">🚪 Logout</button></div>
      </aside>

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="mb-8"><h1 className="text-2xl font-bold text-primary">Student Dashboard</h1><p className="text-text-light text-sm">Welcome, {user.name}</p></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[{ label: 'Attendance', value: `${attendancePct}%`, icon: '✅' }, { label: 'Subjects', value: results.length, icon: '📚' }, { label: 'Avg Marks', value: avgMarks, icon: '🏆' }, { label: 'Days Recorded', value: attendance.length, icon: '📅' }].map(c => (
            <div key={c.label} className="card"><div className="text-2xl mb-1">{c.icon}</div><div className="text-2xl font-bold text-primary">{c.value}</div><div className="text-text-light text-xs">{c.label}</div></div>
          ))}
        </div>
        {loading && <div className="text-text-light animate-pulse">Loading...</div>}

        {tab === 'profile' && profile && (
          <div className="card max-w-2xl">
            <div className="flex items-center gap-5 mb-8 pb-6 border-b border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">{user.name[0]}</div>
              <div><h2 className="text-xl font-bold text-primary">{profile.name}</h2><div className="text-text-light text-sm">{profile.email}</div><div className="badge-blue mt-2">{profile.student_id}</div></div>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[{ label: 'Class', v: profile.class }, { label: 'Section', v: profile.section }, { label: 'Phone', v: profile.phone }, { label: 'Parent', v: profile.parent_name }].map(f => (
                <div key={f.label}><div className="text-xs text-text-light font-semibold uppercase tracking-wide mb-1">{f.label}</div><div className="font-semibold text-primary">{f.v || '–'}</div></div>
              ))}
            </div>
          </div>
        )}

        {tab === 'attendance' && (
          <div className="card">
            <div className="flex items-center justify-between mb-5"><h3 className="font-bold text-primary">Attendance History</h3><div className={`text-lg font-bold ${attendancePct >= 75 ? 'text-green-600' : 'text-red-500'}`}>{attendancePct}% Overall</div></div>
            {attendance.length === 0 ? <div className="text-center py-10 text-text-light">No records yet.</div> : (
              <div className="overflow-auto max-h-96">
                <table className="w-full text-sm"><thead className="bg-gray-50 sticky top-0"><tr>{['Date', 'Status'].map(h => <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-text-light uppercase">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-100">{attendance.map(a => (<tr key={a.id}><td className="px-5 py-3">{new Date(a.date).toLocaleDateString('en-IN')}</td><td className="px-5 py-3"><span className={`badge ${a.status === 'PRESENT' ? 'badge-green' : a.status === 'ABSENT' ? 'badge-red' : 'badge-blue'}`}>{a.status}</span></td></tr>))}</tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'results' && (
          <div className="card">
            <h3 className="font-bold text-primary mb-5">Exam Results</h3>
            {results.length === 0 ? <div className="text-center py-10 text-text-light">No results yet.</div> : (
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
            )}
          </div>
        )}

        {tab === 'timetable' && (
          <div className="card overflow-hidden p-0">
            {timetable.length === 0 ? <div className="p-8 text-center text-text-light">No timetable yet.</div> : (
              <table className="w-full text-sm">
                <thead className="bg-primary text-white"><tr>{['Subject', 'Faculty', 'Time'].map(h => <th key={h} className="px-5 py-4 text-left font-semibold">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-100">{timetable.map((row, i) => (<tr key={row.id} className={i % 2 === 1 ? 'bg-gray-50' : ''}><td className="px-5 py-3 font-semibold text-primary">{row.subject}</td><td className="px-5 py-3 text-text-light">{row.faculty}</td><td className="px-5 py-3 text-secondary font-medium">{row.time}</td></tr>))}</tbody>
              </table>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
