'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import { Lock, ShieldAlert, ArrowLeft } from 'lucide-react';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ password }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (res.ok) {
        router.push('/admin');
      } else {
        setError('Invalid Security Clearance');
      }
    } catch (err) {
      setError('System connection failure');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-bg-surface relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan/5 blur-[120px] rounded-full"></div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-pink/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="relative z-10 w-full max-w-md space-y-8">
        <Link href="/" className="inline-flex items-center gap-2 text-text-muted hover:text-cyan transition-colors text-sm font-bold uppercase tracking-widest">
           <ArrowLeft size={16} /> Back to Terminal
        </Link>

        <div className="card-premium p-10 border-cyan/20">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 bg-cyan-soft border border-cyan/20 rounded-2xl flex items-center justify-center text-cyan shadow-lg shadow-cyan/10">
               <Lock size={32} />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-text-primary tracking-tight">Admin Gate</h1>
              <p className="text-text-secondary text-sm">Enter security credentials to access the management core.</p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-6">
              <div className="space-y-2 text-left">
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest px-1">Security Token</label>
                <div className="relative">
                  <input
                    type="password"
                    className="input-premium pl-4 pr-4 py-3 h-14"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-pink text-xs font-bold bg-pink-soft p-3 rounded-xl border border-pink/20 animate-shake">
                   <ShieldAlert size={14} /> {error}
                </div>
              )}

              <button 
                type="submit" 
                disabled={loading}
                className="btn-cyan w-full h-14 text-sm font-bold uppercase tracking-widest shadow-lg shadow-cyan/20"
              >
                {loading ? 'Authenticating...' : 'Establish Connection'}
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-[10px] text-text-muted font-bold uppercase tracking-[0.2em]">
          Restricted Access Area • MJ Academy v2.0
        </p>
      </div>
    </div>
  );
}
