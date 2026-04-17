'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  adminFetch, adminPost, adminPut, adminDelete, adminPostForm
} from '@/lib/api';

const TABS = ['overview', 'announcements', 'students', 'teachers', 'parents', 'gallery', 'admissions', 'messages', 'timetable'];

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('overview');
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // New announcement form
  const [newAnn, setNewAnn] = useState({ title: '', content: '' });
  const [newTT, setNewTT] = useState({ class: '', section: '', subject: '', faculty: '', time: '' });

  useEffect(() => {
    const stored = localStorage.getItem('edvora_user');
    if (!stored) { router.push('/auth/login'); return; }
    const u = JSON.parse(stored);
    if (u.role !== 'ADMIN') { router.push('/'); return; }
    setUser(u);
  }, []);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setLoading(true);
      try {
        const arr = (val) => Array.isArray(val) ? val : [];
        if (tab === 'overview' || tab === 'announcements') {
          const ann = await adminFetch('/announcements');
          setData(d => ({ ...d, announcements: arr(ann) }));
        }
        if (tab === 'overview') {
          const [students, teachers, parents, admissions] = await Promise.all([
            adminFetch('/students'), adminFetch('/teachers'),
            adminFetch('/parents'), adminFetch('/admissions'),
          ]);
          setData(d => ({ ...d, students: arr(students), teachers: arr(teachers), parents: arr(parents), admissions: arr(admissions) }));
        }
        if (tab === 'students') { const r = await adminFetch('/students'); setData(d => ({ ...d, students: arr(r) })); }
        if (tab === 'teachers') { const r = await adminFetch('/teachers'); setData(d => ({ ...d, teachers: arr(r) })); }
        if (tab === 'parents') { const r = await adminFetch('/parents'); setData(d => ({ ...d, parents: arr(r) })); }
        if (tab === 'gallery') { const r = await adminFetch('/gallery'); setData(d => ({ ...d, gallery: arr(r) })); }
        if (tab === 'admissions') { const r = await adminFetch('/admissions'); setData(d => ({ ...d, admissions: arr(r) })); }
        if (tab === 'messages') { const r = await adminFetch('/contact-messages'); setData(d => ({ ...d, messages: arr(r) })); }
        if (tab === 'timetable') { const r = await adminFetch('/timetable'); setData(d => ({ ...d, timetable: arr(r) })); }
      } finally { setLoading(false); }
    };
    load();
  }, [tab, user]);

  const logout = () => {
    localStorage.removeItem('edvora_token');
    localStorage.removeItem('edvora_user');
    router.push('/');
  };

  const createAnnouncement = async () => {
    if (!newAnn.title) return;
    await adminPost('/announcements', newAnn);
    setNewAnn({ title: '', content: '' });
    const ann = await adminFetch('/announcements');
    setData(d => ({ ...d, announcements: ann }));
  };

  const deleteAnnouncement = async (id) => {
    await adminDelete(`/announcements/${id}`);
    setData(d => ({ ...d, announcements: d.announcements.filter(a => a.id !== id) }));
  };

  const deleteUser = async (id) => {
    if (!confirm('Delete this user?')) return;
    await adminDelete(`/users/${id}`);
    const r = await adminFetch('/students');
    setData(d => ({ ...d, students: r }));
  };

  const createTimetable = async () => {
    if (!newTT.class || !newTT.subject) return;
    await adminPost('/timetable', newTT);
    setNewTT({ class: '', section: '', subject: '', faculty: '', time: '' });
    const r = await adminFetch('/timetable');
    setData(d => ({ ...d, timetable: r }));
  };

  const updateAdmissionStatus = async (id, status) => {
    await adminPut(`/admissions/${id}/status`, { status });
    const r = await adminFetch('/admissions');
    setData(d => ({ ...d, admissions: r }));
  };

  if (!user) return null;

  const overviewCards = [
    { label: 'Students', value: data.students?.length ?? '–', icon: '👩‍🎓', color: 'bg-blue-50 text-blue-600' },
    { label: 'Teachers', value: data.teachers?.length ?? '–', icon: '👨‍🏫', color: 'bg-green-50 text-green-600' },
    { label: 'Parents', value: data.parents?.length ?? '–', icon: '👪', color: 'bg-purple-50 text-purple-600' },
    { label: 'Admissions', value: data.admissions?.length ?? '–', icon: '📋', color: 'bg-orange-50 text-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white flex-shrink-0 hidden lg:flex flex-col min-h-screen">
        <div className="p-6 border-b border-white/10">
          <div className="font-bold text-xl">Edvora Admin</div>
          <div className="text-accent text-xs mt-1">{user.name}</div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all capitalize ${
                tab === t ? 'bg-secondary text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}>
              {t === 'overview' ? '📊 Overview' : t === 'announcements' ? '📢 Announcements' :
               t === 'students' ? '👩‍🎓 Students' : t === 'teachers' ? '👨‍🏫 Teachers' :
               t === 'parents' ? '👪 Parents' : t === 'gallery' ? '🖼️ Gallery' :
               t === 'admissions' ? '📋 Admissions' : t === 'messages' ? '✉️ Messages' : '📅 Timetable'}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button onClick={logout} className="w-full text-left px-4 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/10 transition-colors">
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-primary capitalize">{tab === 'overview' ? 'Dashboard Overview' : tab}</h1>
          <p className="text-text-light text-sm">Admin Control Panel</p>
        </div>

        {loading && <div className="text-text-light animate-pulse">Loading...</div>}

        {/* Overview */}
        {tab === 'overview' && !loading && (
          <div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {overviewCards.map(c => (
                <div key={c.label} className="card flex items-center gap-4">
                  <div className={`w-12 h-12 ${c.color} rounded-xl flex items-center justify-center text-2xl`}>{c.icon}</div>
                  <div>
                    <div className="text-2xl font-bold text-primary">{c.value}</div>
                    <div className="text-text-light text-xs">{c.label}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="card">
              <h3 className="font-bold text-primary mb-4">Recent Announcements</h3>
              {(data.announcements || []).slice(0, 3).map(a => (
                <div key={a.id} className="py-3 border-b border-gray-100 last:border-0">
                  <div className="font-semibold text-sm text-primary">{a.title}</div>
                  <div className="text-text-light text-xs mt-0.5">{a.content?.slice(0, 80)}...</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Announcements */}
        {tab === 'announcements' && !loading && (
          <div>
            <div className="card mb-6">
              <h3 className="font-bold text-primary mb-4">Create Announcement</h3>
              <div className="space-y-3">
                <input className="form-input" placeholder="Title"
                  value={newAnn.title} onChange={e => setNewAnn({ ...newAnn, title: e.target.value })} />
                <textarea className="form-input h-24 resize-none" placeholder="Content"
                  value={newAnn.content} onChange={e => setNewAnn({ ...newAnn, content: e.target.value })} />
                <button onClick={createAnnouncement} className="btn-primary">+ Post Announcement</button>
              </div>
            </div>
            <div className="space-y-3">
              {(data.announcements || []).map(a => (
                <div key={a.id} className="card flex items-start justify-between gap-4">
                  <div>
                    <div className="font-bold text-primary">{a.title}</div>
                    <div className="text-text-light text-sm mt-1">{a.content}</div>
                    <div className="text-xs text-text-light mt-2">{new Date(a.created_at).toLocaleDateString('en-IN')}</div>
                  </div>
                  <button onClick={() => deleteAnnouncement(a.id)} className="btn-danger text-xs flex-shrink-0">Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Students */}
        {tab === 'students' && !loading && (
          <div className="card overflow-hidden p-0">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>{['Name', 'Email', 'Student ID', 'Class', 'Section'].map(h => (
                  <th key={h} className="px-5 py-4 text-left font-semibold">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(data.students || []).map((s, i) => (
                  <tr key={s.id} className={i % 2 === 1 ? 'bg-gray-50' : ''}>
                    <td className="px-5 py-3 font-medium text-primary">{s.name || '–'}</td>
                    <td className="px-5 py-3 text-text-light">{s.email || '–'}</td>
                    <td className="px-5 py-3 text-text-light">{s.student_id}</td>
                    <td className="px-5 py-3 text-text-light">{s.class || '–'}</td>
                    <td className="px-5 py-3 text-text-light">{s.section || '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Teachers */}
        {tab === 'teachers' && !loading && (
          <div className="card overflow-hidden p-0">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>{['Name', 'Email', 'Subject', 'Phone'].map(h => (
                  <th key={h} className="px-5 py-4 text-left font-semibold">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(data.teachers || []).map((t, i) => (
                  <tr key={t.id} className={i % 2 === 1 ? 'bg-gray-50' : ''}>
                    <td className="px-5 py-3 font-medium text-primary">{t.name}</td>
                    <td className="px-5 py-3 text-text-light">{t.email || '–'}</td>
                    <td className="px-5 py-3 text-text-light">{t.subject || '–'}</td>
                    <td className="px-5 py-3 text-text-light">{t.phone || '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Parents */}
        {tab === 'parents' && !loading && (
          <div className="card overflow-hidden p-0">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>{['Name', 'Email', 'Phone'].map(h => (
                  <th key={h} className="px-5 py-4 text-left font-semibold">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(data.parents || []).map((p, i) => (
                  <tr key={p.id} className={i % 2 === 1 ? 'bg-gray-50' : ''}>
                    <td className="px-5 py-3 font-medium text-primary">{p.name}</td>
                    <td className="px-5 py-3 text-text-light">{p.email || p.user_email || '–'}</td>
                    <td className="px-5 py-3 text-text-light">{p.phone || '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Admissions */}
        {tab === 'admissions' && !loading && (
          <div className="card overflow-hidden p-0">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>{['Student', 'Parent', 'Email', 'Phone', 'Class', 'Status', 'Action'].map(h => (
                  <th key={h} className="px-4 py-4 text-left font-semibold">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(data.admissions || []).map((a, i) => (
                  <tr key={a.id} className={i % 2 === 1 ? 'bg-gray-50' : ''}>
                    <td className="px-4 py-3 font-medium text-primary">{a.student_name}</td>
                    <td className="px-4 py-3 text-text-light">{a.parent_name || '–'}</td>
                    <td className="px-4 py-3 text-text-light">{a.email}</td>
                    <td className="px-4 py-3 text-text-light">{a.phone || '–'}</td>
                    <td className="px-4 py-3 text-text-light">{a.class_applied || '–'}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${a.status === 'APPROVED' ? 'badge-green' : a.status === 'REJECTED' ? 'badge-red' : 'badge-blue'}`}>
                        {a.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select className="text-xs border rounded px-2 py-1"
                        value={a.status} onChange={e => updateAdmissionStatus(a.id, e.target.value)}>
                        <option value="PENDING">Pending</option>
                        <option value="APPROVED">Approve</option>
                        <option value="REJECTED">Reject</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Messages */}
        {tab === 'messages' && !loading && (
          <div className="space-y-4">
            {(data.messages || []).map(m => (
              <div key={m.id} className="card">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-bold text-primary">{m.name}</div>
                  <div className="text-xs text-text-light">{new Date(m.created_at).toLocaleDateString('en-IN')}</div>
                </div>
                <div className="text-text-light text-sm mb-2">{m.email}</div>
                <div className="text-sm bg-gray-50 rounded-lg p-3">{m.message}</div>
              </div>
            ))}
          </div>
        )}

        {/* Timetable */}
        {tab === 'timetable' && !loading && (
          <div>
            <div className="card mb-6">
              <h3 className="font-bold text-primary mb-4">Add Timetable Entry</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {['class', 'section', 'subject', 'faculty', 'time'].map(f => (
                  <input key={f} className="form-input" placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
                    value={newTT[f]} onChange={e => setNewTT({ ...newTT, [f]: e.target.value })} />
                ))}
              </div>
              <button onClick={createTimetable} className="btn-primary mt-3">+ Add Entry</button>
            </div>
            <div className="card overflow-hidden p-0">
              <table className="w-full text-sm">
                <thead className="bg-primary text-white">
                  <tr>{['Class', 'Section', 'Subject', 'Faculty', 'Time', ''].map(h => (
                    <th key={h} className="px-5 py-4 text-left font-semibold">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {(data.timetable || []).map((row, i) => (
                    <tr key={row.id} className={i % 2 === 1 ? 'bg-gray-50' : ''}>
                      <td className="px-5 py-3 font-medium text-primary">{row.class}</td>
                      <td className="px-5 py-3 text-text-light">{row.section}</td>
                      <td className="px-5 py-3">{row.subject}</td>
                      <td className="px-5 py-3 text-text-light">{row.faculty}</td>
                      <td className="px-5 py-3 text-secondary font-medium">{row.time}</td>
                      <td className="px-5 py-3">
                        <button onClick={async () => {
                          await adminDelete(`/timetable/${row.id}`);
                          const r = await adminFetch('/timetable');
                          setData(d => ({ ...d, timetable: r }));
                        }} className="text-red-500 hover:text-red-700 text-xs">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Gallery */}
        {tab === 'gallery' && !loading && (
          <div>
            <div className="card mb-6">
              <h3 className="font-bold text-primary mb-4">Add Gallery Item</h3>
              <GalleryUploadForm onSuccess={async () => {
                const r = await adminFetch('/gallery');
                setData(d => ({ ...d, gallery: r }));
              }} />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(data.gallery || []).map(g => (
                <div key={g.id} className="card p-4 relative">
                  <div className="w-full h-36 bg-gray-100 rounded-lg mb-3 overflow-hidden">
                    {g.image_url ? (
                      <img src={g.image_url} alt={g.title} className="w-full h-full object-cover" />
                    ) : <div className="w-full h-full flex items-center justify-center text-4xl">🖼️</div>}
                  </div>
                  <div className="font-semibold text-primary text-sm">{g.title}</div>
                  <div className="text-xs text-text-light">{g.category} — {g.type}</div>
                  <button onClick={async () => {
                    await adminDelete(`/gallery/${g.id}`);
                    const r = await adminFetch('/gallery');
                    setData(d => ({ ...d, gallery: r }));
                  }} className="mt-2 text-xs text-red-500 hover:text-red-700">Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function GalleryUploadForm({ onSuccess }) {
  const [f, setF] = useState({ title: '', type: 'ACADEMIC', category: '' });
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(f).forEach(([k, v]) => formData.append(k, v));
    if (file) formData.append('image', file);
    await adminPostForm('/gallery', formData);
    setF({ title: '', type: 'ACADEMIC', category: '' });
    setFile(null);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <input className="form-input" placeholder="Title" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} />
      <select className="form-select" value={f.type} onChange={e => setF({ ...f, type: e.target.value })}>
        <option value="ACADEMIC">Academic</option>
        <option value="NON_ACADEMIC">Non-Academic</option>
      </select>
      <input className="form-input" placeholder="Category" value={f.category} onChange={e => setF({ ...f, category: e.target.value })} />
      <input className="form-input" type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
      <div className="md:col-span-4">
        <button type="submit" className="btn-primary">+ Add to Gallery</button>
      </div>
    </form>
  );
}
