'use client';

/* ─────────────────────────────────────────────
   Shared status config
───────────────────────────────────────────── */
export const STATUS_CONFIG = {
  Pending: {
    color: 'text-slate-400',
    bg: 'bg-slate-500/10',
    border: 'border-slate-500/20',
    dot: 'bg-slate-400',
    glow: '',
  },
  'In Progress': {
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/25',
    dot: 'bg-blue-400',
    glow: 'shadow-blue-500/10',
  },
  Success: {
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/25',
    dot: 'bg-emerald-400',
    glow: 'shadow-emerald-500/10',
  },
  Failed: {
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/25',
    dot: 'bg-red-400',
    glow: 'shadow-red-500/10',
  },
};

export function StatusBadge({ status, size = 'sm' }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.Pending;
  const isPulse = status === 'In Progress';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium border ${cfg.color} ${cfg.bg} ${cfg.border} ${
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-sm'
      }`}
    >
      <span className={`rounded-full flex-shrink-0 ${cfg.dot} ${isPulse ? 'dot-pulse' : ''} ${size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2'}`} />
      {status}
    </span>
  );
}
