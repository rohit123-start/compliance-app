'use client';

import { useState, useMemo } from 'react';
import { getCombinedSchema } from '../lib/complianceModules';

function Field({ label, error, children, optional }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <label className="block text-sm font-medium text-slate-300">{label}</label>
        {optional && <span className="text-xs text-slate-500">Optional</span>}
      </div>
      {children}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

export default function DynamicFormPage({ draftEntity, user, onSubmit, onCancel }) {
  // Generate schema dynamically from both countries
  const schema = useMemo(() => {
    return getCombinedSchema(draftEntity.entityCountry, user.userCountry);
  }, [draftEntity.entityCountry, user.userCountry]);

  // Form state maps field ID to value
  const [form, setForm] = useState(() => {
    const initial = {};
    schema.forEach(f => { initial[f.id] = ''; });
    return initial;
  });
  
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    schema.forEach(field => {
      if (!field.optional && !form[field.id].trim()) {
        e[field.id] = 'This field is required';
      }
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(form); // Form is valid, trigger verification
    }
  };

  return (
    <div className="min-h-screen px-4 py-12 animate-fade-in flex flex-col items-center">
      <div className="w-full max-w-xl">
        
        <button onClick={onCancel} className="text-slate-500 hover:text-white text-sm flex items-center gap-2 mb-6 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="glass rounded-3xl p-8 glow-indigo">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300">
                {draftEntity.entityType}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">{draftEntity.entityName}</h1>
            <p className="text-sm text-slate-400">
              Step 2: Dynamic Compliance Requirements
            </p>
          </div>

          <div className="mb-6 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-sm">
            <p className="text-indigo-300 mb-2 font-semibold">Schema generation based on:</p>
            <ul className="space-y-1 text-slate-300">
              <li>🌍 Entity Country: <strong>{draftEntity.entityCountry}</strong></li>
              <li>👤 User Country: <strong>{user.userCountry}</strong></li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            
            {schema.map(field => (
              <Field key={field.id} label={field.label} error={errors[field.id]} optional={field.optional}>
                <input
                  type="text"
                  value={form[field.id]}
                  onChange={e => {
                    const val = e.target.value;
                    setForm(f => ({ ...f, [field.id]: val }));
                    if (errors[field.id]) setErrors(errs => ({ ...errs, [field.id]: null }));
                  }}
                  placeholder={field.placeholder}
                  className="w-full input-field rounded-xl px-4 py-3 text-sm"
                />
              </Field>
            ))}

            <button type="submit" className="btn-primary w-full py-4 rounded-xl text-white font-semibold text-sm mt-8 flex items-center justify-center gap-2">
              Start Verification
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
