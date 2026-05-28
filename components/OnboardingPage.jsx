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

const INDUSTRIES = [
  'Technology',
  'Finance & Banking',
  'Healthcare',
  'Retail & E-commerce',
  'Manufacturing',
  'Consulting',
  'Education',
  'Energy & Utilities',
  'Real Estate',
  'Logistics & Supply Chain',
  'Other',
];

/* ── Small reusable field wrapper ── */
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

export default function OnboardingPage({ onSubmit }) {
  const [form, setForm] = useState({
    companyName: '',
    countryOfOrigin: '',
    industry: '',
    registrationNumber: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.companyName.trim()) e.companyName = 'Company name is required';
    if (!form.countryOfOrigin) e.countryOfOrigin = 'Country of origin is required';
    if (!form.industry) e.industry = 'Industry is required';
    if (!form.registrationNumber.trim())
      e.registrationNumber = 'Registration number is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    // Brief animation delay before navigating
    setTimeout(() => onSubmit(form), 600);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const baseInput =
    'w-full input-field rounded-xl px-4 py-3 text-sm transition-all duration-200';
  const errBorder = 'border border-red-500/50';
  const okBorder = 'border border-white/10';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg animate-slide-up">

        {/* ── Hero header ── */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-[72px] h-[72px] rounded-[22px] bg-gradient-to-br from-indigo-500 to-violet-600 mb-6 shadow-2xl shadow-indigo-500/30">
            <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-3">
            Cross-Border{' '}
            <span className="gradient-text">Compliance</span>
          </h1>
          <p className="text-slate-400 text-sm max-w-xs mx-auto leading-relaxed">
            Streamline your global regulatory compliance across&nbsp;
            <span className="text-slate-300 font-medium">US, India &amp; Singapore</span>
          </p>
        </div>

        {/* ── Form card ── */}
        <div className="glass rounded-3xl p-8 glow-indigo">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-5 rounded-full bg-gradient-to-b from-indigo-400 to-violet-500" />
            <h2 className="text-lg font-semibold text-white">Company Onboarding</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>

            {/* Company Name */}
            <Field label="Company Name" error={errors.companyName}>
              <input
                id="companyName"
                type="text"
                value={form.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                placeholder="e.g. Acme Corporation"
                className={`${baseInput} ${errors.companyName ? errBorder : okBorder}`}
              />
            </Field>

            {/* Country */}
            <Field label="Country of Origin" error={errors.countryOfOrigin}>
              <div className="relative">
                <select
                  id="countryOfOrigin"
                  value={form.countryOfOrigin}
                  onChange={(e) => handleChange('countryOfOrigin', e.target.value)}
                  className={`${baseInput} ${errors.countryOfOrigin ? errBorder : okBorder} appearance-none pr-10 cursor-pointer`}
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

            {/* Industry */}
            <Field label="Industry" error={errors.industry}>
              <div className="relative">
                <select
                  id="industry"
                  value={form.industry}
                  onChange={(e) => handleChange('industry', e.target.value)}
                  className={`${baseInput} ${errors.industry ? errBorder : okBorder} appearance-none pr-10 cursor-pointer`}
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                >
                  <option value="" disabled>Select industry…</option>
                  {INDUSTRIES.map((i) => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </Field>

            {/* Registration Number */}
            <Field label="Registration Number" error={errors.registrationNumber}>
              <input
                id="registrationNumber"
                type="text"
                value={form.registrationNumber}
                onChange={(e) => handleChange('registrationNumber', e.target.value)}
                placeholder="e.g. REG-2024-001234"
                className={`${baseInput} ${errors.registrationNumber ? errBorder : okBorder}`}
              />
            </Field>

            {/* Submit */}
            <button
              id="startComplianceCheck"
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full py-4 rounded-2xl text-white font-semibold text-sm tracking-wide flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Initialising…
                </>
              ) : (
                <>
                  Start Compliance Check
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer note */}
        <p className="text-center text-slate-600 text-xs mt-5">
          🔒 All data processed locally — no external servers
        </p>
      </div>
    </div>
  );
}
