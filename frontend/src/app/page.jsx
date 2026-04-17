'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { fetchAnnouncements } from '@/lib/api';

const stats = [
  { value: '2500+', label: 'Students Enrolled' },
  { value: '120+', label: 'Expert Teachers' },
  { value: '25+', label: 'Years of Excellence' },
  { value: '98%', label: 'Pass Rate' },
];

const highlights = [
  { icon: '🏆', title: 'Award-Winning School', desc: 'Recognized nationally for academic excellence and innovation.' },
  { icon: '💻', title: 'Smart Classrooms', desc: 'Tech-integrated classrooms with digital tools for modern learning.' },
  { icon: '🌱', title: 'Holistic Development', desc: 'Balancing academics, sports, arts, and character building.' },
  { icon: '🤝', title: 'Parent Partnership', desc: 'Transparent communication between teachers, students, and parents.' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Parent', text: 'Edvora transformed my daughter\'s learning journey. The teachers are exceptionally dedicated and the digital platform keeps us connected.' },
  { name: 'Rahul Verma', role: 'Student (Class 10)', text: 'I love how I can access my results and timetable anytime. The platform makes studying so much easier!' },
  { name: 'Dr. Anita Rao', role: 'Teacher', text: 'Managing attendance and uploading materials is now effortless. Edvora has made our administrative work so much lighter.' },
];

export default function HomePage() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    fetchAnnouncements()
      .then((data) => setAnnouncements(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  return (
    <div className="bg-background">
      {/* ── Hero ── */}
      <section className="gradient-hero text-white min-h-[92vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #87CEEB 0%, transparent 50%), radial-gradient(circle at 80% 20%, #2563EB 0%, transparent 50%)' }} />
        <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-white/20">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
              Admissions Open for 2025–26
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Where{' '}
              <span className="text-accent">Education</span>
              <br />Meets Innovation
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-10 max-w-xl">
              Edvora is a premier school delivering excellence in academics, technology,
              and character development — preparing students for a brighter tomorrow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/admissions"
                className="bg-secondary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-600 transition-all hover:scale-105 shadow-xl text-center">
                Apply for Admission →
              </Link>
              <Link href="/about"
                className="bg-white/15 text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/25 transition-all text-center backdrop-blur-sm">
                Learn More
              </Link>
            </div>
          </div>
        </div>
        {/* Floating cards */}
        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 space-y-4">
          {[{ icon: '📚', label: '6 Core Subjects' }, { icon: '🎨', label: '4 Extracurriculars' }, { icon: '🏅', label: 'CBSE Curriculum' }].map((c) => (
            <div key={c.label} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-5 py-4 flex items-center gap-3 shadow-lg">
              <span className="text-2xl">{c.icon}</span>
              <span className="text-sm font-semibold text-white">{c.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-secondary py-10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-black">{s.value}</div>
              <div className="text-sm text-blue-200 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Announcements ── */}
      <section className="section-padding bg-background">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="section-title">Latest Announcements</h2>
            <p className="section-subtitle">Stay updated with school news and events</p>
          </div>
          {announcements.length === 0 ? (
            <p className="text-center text-text-light">No announcements yet.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {announcements.slice(0, 6).map((a) => (
                <div key={a.id} className="card hover:shadow-card-hover transition-shadow duration-300 border-l-4 border-secondary">
                  <div className="badge-blue mb-3">
                    {new Date(a.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>
                  <h3 className="font-bold text-primary text-lg mb-2">{a.title}</h3>
                  <p className="text-text-light text-sm leading-relaxed">{a.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Highlights ── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="section-title">Why Choose Edvora?</h2>
            <p className="section-subtitle">A school built for the future</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <div key={h.title} className="card text-center hover:shadow-card-hover transition-shadow duration-300 group">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-200">{h.icon}</div>
                <h3 className="font-bold text-primary text-lg mb-2">{h.title}</h3>
                <p className="text-text-light text-sm">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section-padding bg-background">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="section-title">What Our Community Says</h2>
            <p className="section-subtitle">Trusted by thousands of students and parents</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card relative">
                <div className="text-6xl text-accent/40 font-serif leading-none mb-2">"</div>
                <p className="text-text-light text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-primary text-sm">{t.name}</div>
                    <div className="text-text-light text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="gradient-hero text-white py-20 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-4xl font-black mb-4">Ready to Join Edvora?</h2>
          <p className="text-white/80 mb-8 text-lg">Admissions are open. Give your child the education they deserve.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admissions" className="bg-secondary text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all">
              Apply Now
            </Link>
            <Link href="/contact" className="bg-white/15 border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/25 transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
