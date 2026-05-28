'use client';

import { useState } from 'react';

const COUNTRIES = [
  'India',
  'United States',
  'Singapore',
  'United Kingdom',
  'Germany',
  'Canada',
  'Australia',
  'Japan',
  'China',
  'Brazil',
  'France',
  'UAE',
  'Other',
];

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10A8 8 0 11 2 10a8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {error}
      </p>}
    </div>
  );
}

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({ username: '', password: '', userCountry: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.username.trim()) e.username = 'Username is required';
    if (!form.password.trim()) e.password = 'Password is required';
    if (mode === 'signup' && !form.userCountry) e.userCountry = 'Country is required';
    
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      if (mode === 'signup') {
        const user = { username: form.username, userCountry: form.userCountry };
        localStorage.setItem(`user_${form.username}`, JSON.stringify(user));
        onLogin(user);
      } else {
        const savedUserStr = localStorage.getItem(`user_${form.username}`);
        if (savedUserStr) {
          const user = JSON.parse(savedUserStr);
          onLogin(user);
        } else {
          setErrors({ username: 'User not found. Try signing up.' });
          setIsSubmitting(false);
        }
      }
    }, 600);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const baseInput = 'w-full input-field rounded-xl px-4 py-3 text-sm transition-all duration-200';
  const errBorder = 'border border-red-500/50';
  const okBorder = 'border border-white/10';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 animate-fade-in">
      <div className="w-full max-w-sm animate-slide-up">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-[64px] h-[64px] rounded-[20px] bg-gradient-to-br from-indigo-500 to-violet-600 mb-5 shadow-2xl shadow-indigo-500/30">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
            Welcome to <span className="gradient-text">Compliance</span>
          </h1>
          <p className="text-slate-400 text-sm">Sign in to manage cross-border entities</p>
        </div>

        <div className="glass rounded-3xl p-8 glow-indigo">
          {/* Tabs */}
          <div className="flex p-1 bg-white/5 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => { setMode('login'); setErrors({}); }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                mode === 'login' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => { setMode('signup'); setErrors({}); }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                mode === 'signup' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Field label="Username" error={errors.username}>
              <input
                type="text"
                value={form.username}
                onChange={(e) => handleChange('username', e.target.value)}
                placeholder="e.g. acme_admin"
                className={`${baseInput} ${errors.username ? errBorder : okBorder}`}
              />
            </Field>

            <Field label="Password (Mock)" error={errors.password}>
              <input
                type="password"
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="••••••••"
                className={`${baseInput} ${errors.password ? errBorder : okBorder}`}
              />
            </Field>

            {mode === 'signup' && (
              <Field label="Your Country" error={errors.userCountry}>
                <div className="relative">
                  <select
                    value={form.userCountry}
                    onChange={(e) => handleChange('userCountry', e.target.value)}
                    className={`${baseInput} ${errors.userCountry ? errBorder : okBorder} appearance-none pr-10 cursor-pointer`}
                    style={{ background: 'rgba(255,255,255,0.05)' }}
                  >
                    <option value="" disabled>Select country…</option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </Field>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full py-3.5 rounded-xl text-white font-semibold text-sm tracking-wide flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
            >
              {isSubmitting ? 'Authenticating...' : (mode === 'login' ? 'Log In' : 'Sign Up')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
