'use client';
import { useState } from 'react';
import { submitContact } from '@/lib/api';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });
    const res = await submitContact(form);
    if (res.message?.toLowerCase().includes('success') || res.message?.toLowerCase().includes('sent')) {
      setStatus({ loading: false, success: true, error: '' });
      setForm({ name: '', email: '', message: '' });
    } else {
      setStatus({ loading: false, success: false, error: res.message || 'Failed to send. Try again.' });
    }
  };

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="gradient-hero text-white py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-5xl font-black mb-4">Contact Us</h1>
          <p className="text-white/80 text-xl">We'd love to hear from you. Reach out anytime.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">Get in Touch</h2>
            <div className="space-y-5 mb-10">
              {[
                { icon: '📍', title: 'Address', lines: ['123 Education Street', 'Knowledge City, Hyderabad — 500001', 'Telangana, India'] },
                { icon: '📞', title: 'Phone', lines: ['+91 98765 43210', '+91 40-2345 6789 (Office)'] },
                { icon: '✉️', title: 'Email', lines: ['info@edvora.edu.in', 'admissions@edvora.edu.in'] },
                { icon: '🕐', title: 'Office Hours', lines: ['Monday – Saturday: 8:00 AM – 5:00 PM', 'Sunday: Closed'] },
              ].map(c => (
                <div key={c.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-primary text-sm mb-1">{c.title}</div>
                    {c.lines.map(l => <div key={l} className="text-text-light text-sm">{l}</div>)}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Map placeholder */}
            <div className="rounded-xl overflow-hidden shadow-card h-64 bg-gray-200">
              <iframe
                title="Edvora Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.3207!2d78.4867!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDIzJzA2LjAiTiA3OMKwMjknMTIuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="card">
            <h2 className="text-2xl font-bold text-primary mb-6">Send a Message</h2>

            {status.success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium text-center">
                ✅ Message sent! We'll get back to you soon.
              </div>
            )}
            {status.error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm text-center">
                ❌ {status.error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="form-label">Your Name *</label>
                <input className="form-input" placeholder="John Doe"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="form-label">Email Address *</label>
                <input className="form-input" type="email" placeholder="john@example.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div>
                <label className="form-label">Message *</label>
                <textarea className="form-input h-36 resize-none" placeholder="How can we help you?"
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
              </div>
              <button type="submit" disabled={status.loading}
                className="btn-primary w-full justify-center py-3 text-base">
                {status.loading ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
