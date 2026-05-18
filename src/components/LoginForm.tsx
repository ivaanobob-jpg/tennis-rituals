'use client';

import { useState } from 'react';
import { login } from '@/lib/actions';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await login(password);
    if (res.success) {
      router.refresh();
    } else {
      setError(res.error || 'Login failed');
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-md w-full border border-border p-10">
        <div className="mb-10 text-center">
          <h2 className="text-[24px] font-[800] text-black uppercase tracking-tight mb-2">
            Admin Access
          </h2>
          <p className="text-[11px] font-bold uppercase text-[#999] tracking-widest">
            Enter password to manage Tennis Rituals
          </p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="password" title="Password" className="block text-[10px] font-bold uppercase tracking-widest text-black mb-2">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full px-4 py-3 bg-[#F5F5F5] border border-border text-[13px] font-medium outline-none focus:bg-white focus:border-black"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div className="text-accent text-[10px] font-bold uppercase tracking-widest text-center">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-3 bg-black text-white text-[11px] font-[800] uppercase tracking-[0.2em] hover:bg-accent transition-colors disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Sign in'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
