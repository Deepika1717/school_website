'use client';
import { useState, useEffect } from 'react';
import { fetchTimetable, fetchMaterials } from '@/lib/api';

const subjects = [
  { icon: '📖', name: 'General English', desc: 'Grammar, comprehension, writing, and literature' },
  { icon: '🔤', name: 'Hindi', desc: 'Language, grammar, and Hindi literature' },
  { icon: '🌿', name: 'Telugu', desc: 'Regional language, literature, and culture' },
  { icon: '🔬', name: 'Science', desc: 'Physics, Chemistry, Biology with practical labs' },
  { icon: '🌍', name: 'Social Studies', desc: 'History, Geography, Civics, and Economics' },
  { icon: '💻', name: 'Computer Science', desc: 'Programming, web basics, MS Office, and digital literacy' },
];

const activities = [
  { icon: '🧘', name: 'Yoga', desc: 'Daily yoga sessions for physical and mental wellness', schedule: 'Mon, Wed, Fri — 7:30 AM' },
  { icon: '⚽', name: 'Sports', desc: 'Cricket, Football, Basketball, Volleyball, Athletics', schedule: 'Tue, Thu — 3:30 PM' },
  { icon: '💃', name: 'Dance', desc: 'Classical & Western dance forms', schedule: 'Wed, Fri — 3:30 PM' },
  { icon: '🎵', name: 'Music', desc: 'Vocal, Keyboard, Guitar, and Tabla', schedule: 'Tue, Thu — 3:30 PM' },
];

const edutechPrograms = [
  { name: 'CBSE Board Excellence', platform: 'Edvora EduTech', category: 'Board Prep', desc: 'Comprehensive CBSE curriculum covering all subjects from Grade 1–10 aligned with national standards.' },
  { name: 'Coding Bootcamp for Kids', platform: 'NxtWave Jr.', category: 'Technology', desc: 'Project-based coding program teaching Python, web development, and problem-solving skills.' },
  { name: 'Science Explorer', platform: 'Byju\'s', category: 'STEM', desc: 'Interactive video lessons and simulations for Physics, Chemistry, and Biology.' },
  { name: 'English Mastery Program', platform: 'British Council', category: 'Language', desc: 'Structured English learning program with speaking, reading, and writing assessments.' },
  { name: 'Olympiad Preparation', platform: 'MTG Learning', category: 'Competition', desc: 'Intensive preparation program for Science, Math, and English Olympiads.' },
  { name: 'Digital Literacy Program', platform: 'Google for Education', category: 'Technology', desc: 'Foundational digital skills: internet safety, Google Workspace, and presentations.' },
];

export default function AcademicsPage() {
  const [timetable, setTimetable] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [activeTab, setActiveTab] = useState('subjects');

  useEffect(() => {
    fetchTimetable().then(setTimetable).catch(() => {});
    fetchMaterials().then(setMaterials).catch(() => {});
  }, []);

  const tabs = ['subjects', 'activities', 'timetable', 'materials', 'edutech'];

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="gradient-hero text-white py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-5xl font-black mb-4">Academics</h1>
          <p className="text-white/80 text-xl">CBSE curriculum with a global outlook</p>
          <div className="flex flex-wrap gap-3 justify-center mt-6">
            {['CBSE Affiliated', 'Grade 1–10', '6 Core Subjects', '4 Extracurriculars'].map(b => (
              <span key={b} className="bg-white/15 text-white px-4 py-1.5 rounded-full text-sm border border-white/25">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex gap-1 overflow-x-auto">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-all capitalize ${
                activeTab === tab
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-text-light hover:text-primary'
              }`}>
              {tab === 'edutech' ? 'EduTech Programs' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <section className="section-padding">
        <div className="container-max">
          {/* Subjects */}
          {activeTab === 'subjects' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map(s => (
                <div key={s.name} className="card hover:shadow-card-hover transition-shadow duration-300">
                  <div className="text-4xl mb-3">{s.icon}</div>
                  <h3 className="font-bold text-primary text-lg mb-2">{s.name}</h3>
                  <p className="text-text-light text-sm">{s.desc}</p>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="badge-blue">CBSE Syllabus</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Activities */}
          {activeTab === 'activities' && (
            <div className="grid md:grid-cols-2 gap-6">
              {activities.map(a => (
                <div key={a.name} className="card hover:shadow-card-hover transition-shadow duration-300">
                  <div className="flex items-start gap-4">
                    <div className="text-5xl">{a.icon}</div>
                    <div>
                      <h3 className="font-bold text-primary text-xl mb-1">{a.name}</h3>
                      <p className="text-text-light text-sm mb-3">{a.desc}</p>
                      <div className="flex items-center gap-2 text-secondary text-sm font-medium">
                        🕐 {a.schedule}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Timetable */}
          {activeTab === 'timetable' && (
            <div>
              {timetable.length === 0 ? (
                <div className="text-center py-16 text-text-light">No timetable entries available yet.</div>
              ) : (
                <div className="card overflow-hidden p-0">
                  <table className="w-full">
                    <thead className="bg-primary text-white">
                      <tr>
                        {['Class', 'Section', 'Subject', 'Faculty', 'Time'].map(h => (
                          <th key={h} className="px-5 py-4 text-left text-sm font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {timetable.map((row, i) => (
                        <tr key={row.id} className={i % 2 === 1 ? 'bg-gray-50' : ''}>
                          <td className="px-5 py-3 font-semibold text-primary text-sm">{row.class}</td>
                          <td className="px-5 py-3 text-text-light text-sm">{row.section}</td>
                          <td className="px-5 py-3 text-text-dark text-sm font-medium">{row.subject}</td>
                          <td className="px-5 py-3 text-text-light text-sm">{row.faculty}</td>
                          <td className="px-5 py-3 text-secondary text-sm font-medium">{row.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Materials */}
          {activeTab === 'materials' && (
            <div>
              {materials.length === 0 ? (
                <div className="text-center py-16 text-text-light">No materials uploaded yet.</div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {materials.map(m => (
                    <div key={m.id} className="card hover:shadow-card-hover transition-shadow duration-300">
                      <div className="text-3xl mb-3">📄</div>
                      <h3 className="font-bold text-primary mb-1">{m.title || 'Course Material'}</h3>
                      <p className="text-text-light text-sm mb-1">Subject: <strong>{m.subject}</strong></p>
                      <p className="text-text-light text-xs mb-4">By {m.teacher_name}</p>
                      <a href={m.file_url} target="_blank" rel="noreferrer"
                        className="btn-outline text-xs py-1.5 px-4">Download</a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* EduTech Programs */}
          {activeTab === 'edutech' && (
            <div>
              <div className="text-center mb-10">
                <h2 className="section-title">EduTech Partner Programs</h2>
                <p className="section-subtitle">Curated third-party programs to enhance learning beyond the classroom</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {edutechPrograms.map(p => (
                  <div key={p.name} className="card hover:shadow-card-hover transition-shadow duration-300">
                    <div className="flex justify-between items-start mb-3">
                      <span className="badge-blue">{p.category}</span>
                      <span className="text-xs text-text-light">{p.platform}</span>
                    </div>
                    <h3 className="font-bold text-primary text-lg mb-2">{p.name}</h3>
                    <p className="text-text-light text-sm leading-relaxed">{p.desc}</p>
                    <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-text-light flex items-center gap-1">
                      🌐 Via {p.platform}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
