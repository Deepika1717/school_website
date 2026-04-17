'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiLogin } from '@/lib/api';

const roleRedirects = {
  ADMIN: '/dashboard/admin',
  TEACHER: '/dashboard/teacher',
  STUDENT: '/dashboard/student',
  PARENT: '/dashboard/parent',
};

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await apiLogin(form);
    setLoading(false);
    if (res.token) {
      localStorage.setItem('edvora_token', res.token);
      localStorage.setItem('edvora_user', JSON.stringify(res.user));
      const r = (res.user?.role || '').toUpperCase();
      router.push(roleRedirects[r] || '/');
    } else {
      setError(res.message || 'Login failed. Check credentials.');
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
          <h1 className="text-3xl font-black text-primary">Welcome back</h1>
          <p className="text-text-light mt-1">Sign in to your Edvora account</p>
        </div>

        <div className="card">
          {error && (
            <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm text-center">
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="form-label">Email Address</label>
              <input id="login-email" className="form-input" type="email" placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required />
            </div>
            <div>
              <label className="form-label">Password</label>
              <input id="login-password" className="form-input" type="password" placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required />
            </div>
            <button id="login-submit" type="submit" disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base mt-2">
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-100 text-center text-sm text-text-light">
            Don't have an account?{' '}
            <Link href="/auth/register" className="text-secondary font-semibold hover:underline">
              Register here
            </Link>
          </div>
        </div>

        {/* Demo hint */}
        <div className="mt-6 p-4 bg-accent/20 rounded-xl border border-accent/40 text-sm text-primary">
          <strong>Admin Demo:</strong> admin@edvora.com / <code className="bg-white px-1.5 py-0.5 rounded">password</code>
        </div>
      </div>
    </div>
  );
}
