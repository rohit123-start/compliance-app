'use client';

import { StatusBadge, getScore } from './shared';

/* ── Single checklist row ── */
function CheckItem({ check, onToggle }) {
  const isPass = check.state === 'pass';
  const isFail = check.state === 'fail';

  return (
    <div
      className={`flex items-center justify-between gap-3 p-4 rounded-xl border transition-all duration-200 ${
        isPass
          ? 'bg-emerald-500/[0.07] border-emerald-500/20'
          : isFail
          ? 'bg-red-500/[0.07] border-red-500/20'
          : 'bg-white/[0.03] border-white/[0.08]'
      }`}
    >
      {/* State icon + label */}
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
            isPass
              ? 'bg-emerald-500/20'
              : isFail
              ? 'bg-red-500/20'
              : 'bg-white/5'
          }`}
        >
          {isPass && (
            <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          )}
          {isFail && (
            <svg className="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
          {!isPass && !isFail && (
            <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
          )}
        </div>

        <span
          className={`text-sm font-medium leading-snug truncate ${
            isPass ? 'text-emerald-300' : isFail ? 'text-red-300' : 'text-slate-300'
          }`}
        >
          {check.label}
        </span>
      </div>

      {/* Pass / Fail toggle buttons */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <button
          onClick={() => onToggle(check.id, 'pass')}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-150 ${
            isPass
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
              : 'bg-white/5 text-slate-500 hover:bg-emerald-500/20 hover:text-emerald-400'
          }`}
        >
          Pass
        </button>
        <button
          onClick={() => onToggle(check.id, 'fail')}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-150 ${
            isFail
              ? 'bg-red-500 text-white shadow-lg shadow-red-500/20'
              : 'bg-white/5 text-slate-500 hover:bg-red-500/20 hover:text-red-400'
          }`}
        >
          Fail
        </button>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────
   Region Detail Page
────────────────────────────────────────── */
export default function RegionDetailPage({
  region,
  onToggleCheck,
  onUpdateRequiredField,
  onSubmit,
  onBack,
}) {
  const passCount = region.checks.filter((c) => c.state === 'pass').length;
  const failCount = region.checks.filter((c) => c.state === 'fail').length;
  const pendingCount = region.checks.filter((c) => c.state === 'pending').length;
  const score = getScore(region.checks);

  /* Preview what the status will be on submit */
  const previewStatus = () => {
    if (region.checks.some((c) => c.state === 'fail')) return 'Failed';
    if (
      region.checks.every((c) => c.state === 'pass') &&
      region.requiredFieldValue.trim()
    )
      return 'Verified';
    return 'In Review';
  };

  const preview = previewStatus();

  const previewColor =
    preview === 'Verified'
      ? 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10'
      : preview === 'Failed'
      ? 'text-red-400 border-red-500/30 bg-red-500/10'
      : 'text-amber-400 border-amber-500/30 bg-amber-500/10';

  return (
    <div className="min-h-screen px-4 py-8 animate-fade-in">
      <div className="max-w-2xl mx-auto">

        {/* ── Back button ── */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors duration-200 mb-8 group text-sm"
        >
          <svg
            className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </button>

        {/* ── Region header card ── */}
        <div className="glass rounded-2xl p-6 mb-5">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <span className="text-5xl leading-none select-none">{region.flag}</span>
              <div>
                <h1 className="text-2xl font-bold text-white">{region.name}</h1>
                <p className="text-slate-400 text-sm mt-0.5">Compliance Verification</p>
              </div>
            </div>
            <StatusBadge status={region.status} size="lg" />
          </div>

          {/* Progress stats row */}
          <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-white/5">
            {[
              { label: 'Passed', value: passCount, color: 'text-emerald-400' },
              { label: 'Failed', value: failCount, color: 'text-red-400' },
              { label: 'Pending', value: pendingCount, color: 'text-slate-400' },
            ].map(({ label, value, color }) => (
              <div key={label} className="text-center bg-white/[0.03] rounded-xl py-3">
                <p className={`text-2xl font-bold ${color}`}>{value}</p>
                <p className="text-slate-600 text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Stacked progress bar: green = pass, red = fail, grey = pending */}
          <div className="mt-4">
            <div className="h-2 rounded-full bg-white/5 overflow-hidden flex">
              <div
                className="bg-emerald-500 transition-all duration-500"
                style={{ width: `${(passCount / region.checks.length) * 100}%` }}
              />
              <div
                className="bg-red-500 transition-all duration-500"
                style={{ width: `${(failCount / region.checks.length) * 100}%` }}
              />
            </div>
            <p className="text-right text-slate-600 text-xs mt-1">{score}% passing</p>
          </div>
        </div>

        {/* ── Required field card ── */}
        <div className="glass rounded-2xl p-6 mb-5">
          <h2 className="flex items-center gap-2 text-white font-semibold text-sm mb-4">
            <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Required Information
          </h2>

          <label className="block text-sm text-slate-400 mb-2">
            {region.requiredFieldLabel}{' '}
            <span className="text-red-400 font-medium">*</span>
          </label>
          <input
            id={`required-field-${region.key}`}
            type="text"
            value={region.requiredFieldValue}
            onChange={(e) => onUpdateRequiredField(e.target.value)}
            placeholder={region.requiredFieldPlaceholder}
            className="w-full input-field border border-white/10 rounded-xl px-4 py-3 text-sm"
          />

          {region.requiredFieldValue ? (
            <p className="mt-2.5 text-xs text-emerald-400 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Field provided — required for Verified status
            </p>
          ) : (
            <p className="mt-2.5 text-xs text-amber-400 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Required for Verified status — fill to complete
            </p>
          )}
        </div>

        {/* ── Checklist card ── */}
        <div className="glass rounded-2xl p-6 mb-5">
          <h2 className="flex items-center gap-2 text-white font-semibold text-sm mb-4">
            <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            Compliance Checklist
            <span className="ml-auto text-slate-600 text-xs font-normal">
              Click Pass / Fail to toggle — click again to reset
            </span>
          </h2>

          <div className="space-y-2.5">
            {region.checks.map((check) => (
              <CheckItem
                key={check.id}
                check={check}
                onToggle={onToggleCheck}
              />
            ))}
          </div>
        </div>

        {/* ── Status preview + Submit ── */}
        <div className="glass rounded-2xl p-5 mb-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <p className="text-slate-500 text-xs mb-1">Projected status after submit</p>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold border ${previewColor}`}>
                {preview}
              </span>
            </div>
            <div className="text-right">
              <p className="text-slate-500 text-xs mb-0.5">Score</p>
              <p className="text-white font-bold text-xl">{score}%</p>
            </div>
          </div>
        </div>

        <button
          id={`submit-region-${region.key}`}
          onClick={onSubmit}
          className="btn-primary w-full py-4 rounded-2xl text-white font-semibold text-base flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Submit Verification
        </button>
        <p className="text-center text-slate-700 text-xs mt-3">
          Status will be saved and visible on the Dashboard
        </p>
      </div>
    </div>
  );
}
