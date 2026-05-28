'use client';

import { StatusBadge, getScore } from './shared';
import { computeBlockStatus, computeFinalStatus } from '../lib/complianceModules';

/* ── Single checklist row ── */
function CheckItem({ check, onToggle }) {
  const isPass = check.state === 'pass';
  const isFail = check.state === 'fail';

  return (
    <div className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition-all duration-200 ${
      isPass ? 'bg-emerald-500/[0.07] border-emerald-500/20'
      : isFail ? 'bg-red-500/[0.07] border-red-500/20'
      : 'bg-white/[0.03] border-white/[0.08]'
    }`}>
      <div className="flex items-center gap-3 min-w-0">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
          isPass ? 'bg-emerald-500/20' : isFail ? 'bg-red-500/20' : 'bg-white/5'
        }`}>
          {isPass && <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>}
          {isFail && <svg className="w-3 h-3 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>}
          {!isPass && !isFail && <div className="w-2 h-2 rounded-full bg-slate-600" />}
        </div>
        <span className={`text-xs font-medium leading-snug truncate ${
          isPass ? 'text-emerald-300' : isFail ? 'text-red-300' : 'text-slate-300'
        }`}>
          {check.label}
        </span>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={() => onToggle(check.id, 'pass')}
          className={`px-2 py-1 rounded text-[10px] font-semibold transition-all ${
            isPass ? 'bg-emerald-500 text-white' : 'bg-white/5 text-slate-500 hover:bg-emerald-500/20 hover:text-emerald-400'
          }`}
        >
          Pass
        </button>
        <button
          onClick={() => onToggle(check.id, 'fail')}
          className={`px-2 py-1 rounded text-[10px] font-semibold transition-all ${
            isFail ? 'bg-red-500 text-white' : 'bg-white/5 text-slate-500 hover:bg-red-500/20 hover:text-red-400'
          }`}
        >
          Fail
        </button>
      </div>
    </div>
  );
}

function ComplianceBlockUI({ title, block, onToggleCheck, onUpdateRequiredField }) {
  if (!block) return null;

  // Predict status based on current UI state
  const projectedStatus = computeBlockStatus({ ...block, hasBeenSubmitted: true });
  const score = getScore(block.checks);

  return (
    <div className="glass rounded-2xl p-5 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{block.flag}</span>
          <h2 className="text-white font-semibold text-sm">{title}</h2>
        </div>
        <StatusBadge status={projectedStatus} />
      </div>

      <div className="mb-4">
        <label className="block text-xs text-slate-400 mb-1.5">{block.requiredFieldLabel} *</label>
        <input
          type="text"
          value={block.requiredFieldValue}
          onChange={(e) => onUpdateRequiredField(e.target.value)}
          placeholder={block.requiredFieldPlaceholder}
          className="w-full input-field border border-white/10 rounded-lg px-3 py-2 text-xs"
        />
      </div>

      <div className="space-y-2 flex-1">
        {block.checks.map(check => (
          <CheckItem key={check.id} check={check} onToggle={onToggleCheck} />
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-xs">
        <span className="text-slate-500">Block Score</span>
        <span className="font-semibold text-white">{score}%</span>
      </div>
    </div>
  );
}

export default function EntityDetailPage({ entity, onToggleCheck, onUpdateRequiredField, onSubmit, onBack }) {
  const isSameCountry = entity.entityCountry === entity.userCountry;

  // Calculate live preview of final status
  const projectedEntityStatus = computeBlockStatus({ ...entity.entityCompliance, hasBeenSubmitted: true });
  const projectedUserStatus = entity.userCompliance ? computeBlockStatus({ ...entity.userCompliance, hasBeenSubmitted: true }) : null;
  
  const projectedFinalStatus = computeFinalStatus(
    { status: projectedEntityStatus },
    projectedUserStatus ? { status: projectedUserStatus } : null
  );

  return (
    <div className="min-h-screen px-4 py-8 animate-fade-in">
      <div className="max-w-5xl mx-auto">
        
        {/* Back Button */}
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm mb-6">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back to Dashboard
        </button>

        {/* Entity Header */}
        <div className="glass rounded-2xl p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300">
                  {entity.entityType}
                </span>
                {entity.registrationId && (
                  <span className="text-slate-500 text-xs">ID: {entity.registrationId}</span>
                )}
              </div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                {entity.entityName}
              </h1>
            </div>

            <div className="text-right">
              <p className="text-slate-500 text-xs mb-1">Final Overall Status</p>
              <StatusBadge status={entity.finalStatus} size="lg" />
            </div>
          </div>
        </div>

        {/* Compliance Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <ComplianceBlockUI 
            title={`Entity Jurisdiction (${entity.entityCountry})`}
            block={entity.entityCompliance}
            onToggleCheck={(checkId, newState) => onToggleCheck('entity', checkId, newState)}
            onUpdateRequiredField={(val) => onUpdateRequiredField('entity', val)}
          />

          {!isSameCountry ? (
            <ComplianceBlockUI 
              title={`User Jurisdiction (${entity.userCountry})`}
              block={entity.userCompliance}
              onToggleCheck={(checkId, newState) => onToggleCheck('user', checkId, newState)}
              onUpdateRequiredField={(val) => onUpdateRequiredField('user', val)}
            />
          ) : (
            <div className="glass rounded-2xl p-5 flex flex-col items-center justify-center text-center border-dashed border-white/10">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">Same Jurisdiction</h3>
              <p className="text-slate-400 text-xs max-w-xs">
                The user and entity are in the same country ({entity.entityCountry}). 
                Only the local entity compliance check is required.
              </p>
            </div>
          )}
        </div>

        {/* Submit Bar */}
        <div className="glass rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-indigo-500/20 bg-indigo-500/[0.02]">
          <div>
            <p className="text-slate-400 text-xs mb-0.5">Projected Result</p>
            <div className="flex items-center gap-2">
              <span className="text-white font-medium text-sm">Status will be:</span>
              <StatusBadge status={projectedFinalStatus} />
            </div>
          </div>

          <button
            onClick={onSubmit}
            className="btn-primary w-full sm:w-auto px-8 py-3 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2"
          >
            Submit Dual-Verification
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </button>
        </div>

      </div>
    </div>
  );
}
