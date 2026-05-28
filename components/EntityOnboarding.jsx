'use client';

import { useState } from 'react';

const COUNTRIES = [
  'India', 'United States', 'Singapore', 'United Kingdom', 'Germany',
  'Canada', 'Australia', 'Japan', 'China', 'Brazil', 'France', 'UAE', 'Other',
];

function Field({ label, error, children }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

export default function EntityOnboarding({ user, onContinue, onCancel }) {
  const [form, setForm] = useState({
    entityType: 'Company',
    entityName: '',
    entityCountry: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.entityName.trim()) e.entityName = 'Name is required';
    if (!form.entityCountry) e.entityCountry = 'Country is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onContinue(form);
    }
  };

  return (
    <div className="min-h-screen px-4 py-12 animate-fade-in flex flex-col items-center">
      <div className="w-full max-w-lg">
        
        <button onClick={onCancel} className="text-slate-500 hover:text-white text-sm flex items-center gap-2 mb-6 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </button>

        <div className="glass rounded-3xl p-8 glow-indigo relative overflow-hidden">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">Step 1: Entity Details</h1>
            <p className="text-sm text-slate-400">
              Basic info. We will generate the compliance schema in the next step.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            
            <div className="flex p-1 bg-white/5 rounded-xl mb-6">
              {['Company', 'Person'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, entityType: type }))}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    form.entityType === type ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <Field label="Entity Name" error={errors.entityName}>
              <input
                type="text"
                value={form.entityName}
                onChange={e => setForm(f => ({ ...f, entityName: e.target.value }))}
                placeholder={form.entityType === 'Company' ? 'e.g. Acme Corp' : 'e.g. Jane Doe'}
                className="w-full input-field rounded-xl px-4 py-3 text-sm"
              />
            </Field>

            <Field label="Entity Country" error={errors.entityCountry}>
              <select
                value={form.entityCountry}
                onChange={e => setForm(f => ({ ...f, entityCountry: e.target.value }))}
                className="w-full input-field rounded-xl px-4 py-3 text-sm appearance-none"
              >
                <option value="" disabled>Select country…</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>

            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-400">
              User Jurisdiction: <strong>{user.userCountry}</strong>
            </div>

            <button type="submit" className="btn-primary w-full py-4 rounded-xl text-white font-semibold text-sm mt-8">
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
