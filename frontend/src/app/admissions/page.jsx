'use client';
import { useState } from 'react';
import { submitAdmission } from '@/lib/api';

const eligibility = [
  { class: 'Nursery – KG', age: '3 – 6 years', criteria: 'Basic cognitive development' },
  { class: 'Grade 1 – 5', age: '6 – 11 years', criteria: 'Previous school TC & basic test' },
  { class: 'Grade 6 – 8', age: '11 – 14 years', criteria: 'TC + entrance assessment' },
  { class: 'Grade 9 – 10', age: '14 – 16 years', criteria: 'TC + merit-based selection' },
];

const feeStructure = [
  { category: 'Nursery – KG', annual: '₹45,000', monthly: '₹3,750' },
  { category: 'Grade 1 – 5', annual: '₹55,000', monthly: '₹4,583' },
  { category: 'Grade 6 – 8', annual: '₹65,000', monthly: '₹5,416' },
  { category: 'Grade 9 – 10', annual: '₹75,000', monthly: '₹6,250' },
];

export default function AdmissionsPage() {
  const [form, setForm] = useState({ student_name: '', parent_name: '', email: '', phone: '', class_applied: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });
    const res = await submitAdmission(form);
    if (res.message?.includes('successfully')) {
      setStatus({ loading: false, success: true, error: '' });
      setForm({ student_name: '', parent_name: '', email: '', phone: '', class_applied: '' });
    } else {
      setStatus({ loading: false, success: false, error: res.message || 'Submission failed.' });
    }
  };

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="gradient-hero text-white py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-5xl font-black mb-4">Admissions 2025–26</h1>
          <p className="text-white/80 text-xl">Join the Edvora family. Applications are now open.</p>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="section-title">Admission Process</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Fill Application', desc: 'Complete the online form below with all details' },
              { step: '02', title: 'Document Verification', desc: 'Submit required documents at the school office' },
              { step: '03', title: 'Assessment / Interview', desc: 'Attend the entrance test or interaction session' },
              { step: '04', title: 'Confirmation', desc: 'Receive admission confirmation and pay fees' },
            ].map((s) => (
              <div key={s.step} className="card text-center relative">
                <div className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center text-xl font-black mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-bold text-primary mb-2">{s.title}</h3>
                <p className="text-text-light text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="section-padding bg-background">
        <div className="container-max">
          <h2 className="section-title text-center mb-10">Eligibility Criteria</h2>
          <div className="card overflow-hidden p-0">
            <table className="w-full">
              <thead className="bg-primary text-white">
                <tr>
                  {['Class', 'Age Requirement', 'Selection Criteria'].map(h => (
                    <th key={h} className="px-6 py-4 text-left text-sm font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {eligibility.map((r, i) => (
                  <tr key={r.class} className={i % 2 === 1 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold text-primary text-sm">{r.class}</td>
                    <td className="px-6 py-4 text-text-light text-sm">{r.age}</td>
                    <td className="px-6 py-4 text-text-light text-sm">{r.criteria}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <h2 className="section-title text-center mb-10">Fee Structure</h2>
          <div className="card overflow-hidden p-0 max-w-3xl mx-auto">
            <table className="w-full">
              <thead className="bg-secondary text-white">
                <tr>
                  {['Category', 'Annual Fee', 'Monthly Installment'].map(h => (
                    <th key={h} className="px-6 py-4 text-left text-sm font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {feeStructure.map((r, i) => (
                  <tr key={r.category} className={i % 2 === 1 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold text-primary text-sm">{r.category}</td>
                    <td className="px-6 py-4 text-secondary font-bold text-sm">{r.annual}</td>
                    <td className="px-6 py-4 text-text-light text-sm">{r.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-text-light text-sm mt-4">* Includes tuition, library, and activity fees. Transport is charged separately.</p>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-padding bg-background">
        <div className="container-max max-w-2xl mx-auto">
          <div className="card">
            <div className="text-center mb-8">
              <h2 className="section-title">Apply Online</h2>
              <p className="section-subtitle text-base">Fill in the details and we'll get back to you within 2 business days</p>
            </div>

            {status.success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium text-center">
                ✅ Application submitted successfully! We'll contact you soon.
              </div>
            )}
            {status.error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm text-center">
                ❌ {status.error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="form-label">Student Name *</label>
                <input className="form-input" placeholder="Full name of the student"
                  value={form.student_name}
                  onChange={(e) => setForm({ ...form, student_name: e.target.value })} required />
              </div>
              <div>
                <label className="form-label">Parent / Guardian Name</label>
                <input className="form-input" placeholder="Parent or guardian name"
                  value={form.parent_name}
                  onChange={(e) => setForm({ ...form, parent_name: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Email Address *</label>
                  <input className="form-input" type="email" placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div>
                  <label className="form-label">Phone Number</label>
                  <input className="form-input" type="tel" placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="form-label">Class Applying For</label>
                <select className="form-select" value={form.class_applied}
                  onChange={(e) => setForm({ ...form, class_applied: e.target.value })}>
                  <option value="">Select class...</option>
                  {['Nursery', 'LKG', 'UKG', ...Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`)].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <button type="submit" disabled={status.loading}
                className="btn-primary w-full justify-center py-3 text-base">
                {status.loading ? 'Submitting...' : 'Submit Application →'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
