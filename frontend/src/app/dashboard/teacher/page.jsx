'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { teacherFetch, teacherPost, teacherPostForm } from '@/lib/api';

export default function TeacherDashboard() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('students');
  const [students, setStudents] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Attendance form
  const [attDate, setAttDate] = useState(new Date().toISOString().split('T')[0]);
  const [attRecords, setAttRecords] = useState([]);
  const [attMsg, setAttMsg] = useState('');

  // Results form
  const [resultSubject, setResultSubject] = useState('');
  const [resultRecords, setResultRecords] = useState([]);
  const [resultMsg, setResultMsg] = useState('');

  // Material form
  const [matSubject, setMatSubject] = useState('');
  const [matTitle, setMatTitle] = useState('');
  const [matFile, setMatFile] = useState(null);
  const [matMsg, setMatMsg] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('edvora_user');
    if (!stored) { router.push('/auth/login'); return; }
    const u = JSON.parse(stored);
    if (!['TEACHER', 'ADMIN'].includes(u.role)) { router.push('/'); return; }
    setUser(u);
  }, []);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    Promise.all([
      teacherFetch('/students'),
      teacherFetch('/materials'),
    ]).then(([s, m]) => {
      setStudents(Array.isArray(s) ? s : []);
      setMaterials(Array.isArray(m) ? m : []);
      setAttRecords((Array.isArray(s) ? s : []).map(st => ({ student_id: st.id, status: 'PRESENT' })));
      setResultRecords((Array.isArray(s) ? s : []).map(st => ({ student_id: st.id, subject: '', marks: '' })));
    }).finally(() => setLoading(false));
  }, [user]);

  const submitAttendance = async () => {
    setAttMsg('');
    const payload = attRecords.map(r => ({ ...r, date: attDate }));
    const res = await teacherPost('/attendance', { attendance: payload });
    setAttMsg(res.message || 'Done');
  };

  const submitResults = async () => {
    setResultMsg('');
    const payload = resultRecords
      .filter(r => r.marks !== '')
      .map(r => ({ ...r, subject: resultSubject }));
    const res = await teacherPost('/results', { results: payload });
    setResultMsg(res.message || 'Done');
  };

  const submitMaterial = async (e) => {
    e.preventDefault();
    setMatMsg('');
    if (!matFile || !matSubject) { setMatMsg('Subject and file are required.'); return; }
    const fd = new FormData();
    fd.append('subject', matSubject);
    fd.append('title', matTitle);
    fd.append('file', matFile);
    const res = await teacherPostForm('/materials', fd);
    setMatMsg(res.message || 'Done');
    const m = await teacherFetch('/materials');
    setMaterials(Array.isArray(m) ? m : []);
    setMatSubject(''); setMatTitle(''); setMatFile(null);
  };

  const logout = () => {
    localStorage.removeItem('edvora_token');
    localStorage.removeItem('edvora_user');
    router.push('/');
  };

  if (!user) return null;

  const tabs = [
    { key: 'students', label: '👩‍🎓 Students' },
    { key: 'attendance', label: '✅ Attendance' },
    { key: 'results', label: '📊 Results' },
    { key: 'materials', label: '📁 Materials' },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-60 bg-primary text-white flex-shrink-0 hidden lg:flex flex-col">
        <div className="p-6 border-b border-white/10">
          <div className="font-bold text-lg">Teacher Portal</div>
          <div className="text-accent text-xs mt-1">{user.name}</div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                tab === t.key ? 'bg-secondary text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}>{t.label}</button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button onClick={logout} className="text-white/60 hover:text-white text-sm px-4 py-2 w-full text-left">🚪 Logout</button>
        </div>
      </aside>

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-primary">Teacher Dashboard</h1>
          <p className="text-text-light text-sm">Welcome, {user.name}</p>
        </div>

        {loading && <div className="text-text-light animate-pulse">Loading...</div>}

        {/* Students List */}
        {tab === 'students' && (
          <div className="card overflow-hidden p-0">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-bold text-primary">All Students</h3>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>{['Student ID', 'Name', 'Class', 'Section', 'Email'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-text-light uppercase tracking-wide">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {students.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 text-secondary font-mono text-xs">{s.student_id}</td>
                    <td className="px-5 py-3 font-medium text-primary">{s.name}</td>
                    <td className="px-5 py-3 text-text-light">{s.class || '–'}</td>
                    <td className="px-5 py-3 text-text-light">{s.section || '–'}</td>
                    <td className="px-5 py-3 text-text-light">{s.email || '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Attendance */}
        {tab === 'attendance' && (
          <div className="card">
            <h3 className="font-bold text-primary mb-5">Mark Attendance</h3>
            <div className="mb-5">
              <label className="form-label">Date</label>
              <input type="date" className="form-input w-48"
                value={attDate} onChange={e => setAttDate(e.target.value)} />
            </div>
            {attMsg && <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">{attMsg}</div>}
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs text-text-light uppercase font-semibold">Student</th>
                    <th className="px-4 py-3 text-left text-xs text-text-light uppercase font-semibold">Class</th>
                    <th className="px-4 py-3 text-left text-xs text-text-light uppercase font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {students.map((s, i) => (
                    <tr key={s.id}>
                      <td className="px-4 py-3 font-medium text-primary">{s.name}</td>
                      <td className="px-4 py-3 text-text-light">{s.class} – {s.section}</td>
                      <td className="px-4 py-3">
                        <select className="form-select w-32 py-1.5 text-xs"
                          value={attRecords[i]?.status || 'PRESENT'}
                          onChange={e => {
                            const updated = [...attRecords];
                            updated[i] = { ...updated[i], status: e.target.value };
                            setAttRecords(updated);
                          }}>
                          <option value="PRESENT">Present</option>
                          <option value="ABSENT">Absent</option>
                          <option value="LATE">Late</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button onClick={submitAttendance} className="btn-primary mt-5">Submit Attendance</button>
          </div>
        )}

        {/* Results */}
        {tab === 'results' && (
          <div className="card">
            <h3 className="font-bold text-primary mb-5">Upload Results</h3>
            <div className="mb-5">
              <label className="form-label">Subject</label>
              <select className="form-select w-64"
                value={resultSubject} onChange={e => setResultSubject(e.target.value)}>
                <option value="">Select subject...</option>
                {['General English', 'Hindi', 'Telugu', 'Science', 'Social', 'Computer'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            {resultMsg && <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">{resultMsg}</div>}
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-text-light uppercase font-semibold">Student</th>
                  <th className="px-4 py-3 text-left text-xs text-text-light uppercase font-semibold">Marks (out of 100)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {students.map((s, i) => (
                  <tr key={s.id}>
                    <td className="px-4 py-3 font-medium text-primary">{s.name}</td>
                    <td className="px-4 py-3">
                      <input type="number" min="0" max="100" className="form-input w-28 py-1.5 text-sm"
                        placeholder="e.g. 85"
                        value={resultRecords[i]?.marks || ''}
                        onChange={e => {
                          const updated = [...resultRecords];
                          updated[i] = { ...updated[i], marks: e.target.value };
                          setResultRecords(updated);
                        }} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button onClick={submitResults} className="btn-primary mt-5">Submit Results</button>
          </div>
        )}

        {/* Materials */}
        {tab === 'materials' && (
          <div>
            <div className="card mb-6">
              <h3 className="font-bold text-primary mb-5">Upload Course Material</h3>
              {matMsg && <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">{matMsg}</div>}
              <form onSubmit={submitMaterial} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Subject</label>
                    <select className="form-select" value={matSubject} onChange={e => setMatSubject(e.target.value)}>
                      <option value="">Select subject...</option>
                      {['General English', 'Hindi', 'Telugu', 'Science', 'Social', 'Computer'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Title / Description</label>
                    <input className="form-input" placeholder="e.g. Chapter 5 Notes"
                      value={matTitle} onChange={e => setMatTitle(e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="form-label">File (PDF, DOC, PPT)</label>
                  <input type="file" className="form-input" accept=".pdf,.doc,.docx,.ppt,.pptx"
                    onChange={e => setMatFile(e.target.files[0])} />
                </div>
                <button type="submit" className="btn-primary">Upload Material</button>
              </form>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {materials.map(m => (
                <div key={m.id} className="card">
                  <div className="text-3xl mb-3">📄</div>
                  <div className="font-bold text-primary text-sm mb-1">{m.title || 'Material'}</div>
                  <div className="badge-blue text-xs mb-3">{m.subject}</div>
                  <div className="text-text-light text-xs mb-3">
                    {new Date(m.created_at).toLocaleDateString('en-IN')}
                  </div>
                  <a href={m.file_url} target="_blank" rel="noreferrer"
                    className="text-secondary text-xs font-semibold hover:underline">Download →</a>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
