'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiRegister } from '@/lib/api';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'STUDENT' });
  const [status, setStatus] = useState({ loading: false, success: false, error: '' });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setStatus({ loading: false, success: false, error: 'Passwords do not match.' });
      return;
    }
    setStatus({ loading: true, success: false, error: '' });
    const res = await apiRegister({ name: form.name, email: form.email, password: form.password, role: form.role });
    if (res.message?.toLowerCase().includes('success')) {
      setStatus({ loading: false, success: true, error: '' });
      setTimeout(() => router.push('/auth/login'), 1500);
    } else {
      setStatus({ loading: false, success: false, error: res.message || 'Registration failed.' });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex w-16 h-16 bg-primary rounded-2xl items-center justify-center text-white text-3xl font-black mb-4 shadow-xl">
            E
          </div>
          <h1 className="text-3xl font-black text-primary">Create Account</h1>
          <p className="text-text-light mt-1">Join the Edvora community today</p>
        </div>

        <div className="card">
          {status.success && (
            <div className="mb-5 p-3.5 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm text-center">
              ✅ Registered successfully! Redirecting to login...
            </div>
          )}
          {status.error && (
            <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm text-center">
              ❌ {status.error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="form-label">Full Name *</label>
              <input className="form-input" placeholder="John Doe"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className="form-label">Email Address *</label>
              <input className="form-input" type="email" placeholder="you@example.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div>
              <label className="form-label">Role *</label>
              <select className="form-select" value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="STUDENT">Student</option>
                <option value="TEACHER">Teacher</option>
                <option value="PARENT">Parent</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Password *</label>
                <input className="form-input" type="password" placeholder="Min 6 chars"
                  value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              </div>
              <div>
                <label className="form-label">Confirm Password *</label>
                <input className="form-input" type="password" placeholder="••••••"
                  value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} required />
              </div>
            </div>
            <button type="submit" disabled={status.loading}
              className="btn-primary w-full justify-center py-3 text-base mt-2">
              {status.loading ? 'Creating account...' : 'Create Account →'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-100 text-center text-sm text-text-light">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-secondary font-semibold hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
