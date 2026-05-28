'use client';

import { StatusBadge } from './shared';
import { getCountryFlag } from '../lib/complianceModules';

function StatTile({ label, value, color }) {
  return (
    <div className="glass rounded-2xl p-4 text-center flex flex-col gap-1">
      <span className={`text-2xl font-bold ${color}`}>{value}</span>
      <span className="text-slate-500 text-xs">{label}</span>
    </div>
  );
}

function EntityCard({ entity }) {
  const isInProgress = entity.status === 'In Progress';
  
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col gap-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300">
              {entity.entityType}
            </span>
          </div>
          <h3 className="text-white font-semibold text-base leading-tight truncate">
            {entity.entityName}
          </h3>
        </div>
        <StatusBadge status={entity.status} />
      </div>

      <div className="flex items-center gap-4 py-3 border-y border-white/5">
        <div className="flex-1">
          <p className="text-slate-500 text-[10px] uppercase tracking-wider mb-1">Entity</p>
          <div className="flex items-center gap-1.5">
            <span className="text-lg leading-none">{getCountryFlag(entity.entityCountry)}</span>
            <span className="text-slate-300 text-xs truncate">{entity.entityCountry}</span>
          </div>
        </div>
        
        {entity.entityCountry !== entity.userCountry && (
          <>
            <div className="w-px h-6 bg-white/10" />
            <div className="flex-1">
              <p className="text-slate-500 text-[10px] uppercase tracking-wider mb-1">User</p>
              <div className="flex items-center gap-1.5">
                <span className="text-lg leading-none">{getCountryFlag(entity.userCountry)}</span>
                <span className="text-slate-300 text-xs truncate">{entity.userCountry}</span>
              </div>
            </div>
          </>
        )}
      </div>

      <div>
        {isInProgress ? (
          <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <svg className="w-5 h-5 animate-spin mb-2" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-xs font-semibold animate-pulse">Verifying Compliance...</span>
          </div>
        ) : (
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Fields Provided</span>
            <span className="text-white font-medium">{entity.formData ? Object.keys(entity.formData).length : 0} fields</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage({ user, entities, onLogout, onNavigateToOnboarding }) {
  const successCount = entities.filter((e) => e.status === 'Success').length;
  const inProgressCount = entities.filter((e) => e.status === 'In Progress').length;
  const failedCount = entities.filter((e) => e.status === 'Failed').length;

  const isGlobalDisable = inProgressCount > 0;

  return (
    <div className="min-h-screen px-4 py-8 animate-fade-in relative">
      
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <header className="flex items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <div>
              <p className="text-slate-500 text-xs">Entity Portfolio</p>
              <h1 className="text-white font-bold text-lg leading-tight truncate">
                {user.username}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="glass rounded-xl px-4 py-2 hidden sm:block text-right border-emerald-500/20 bg-emerald-500/5">
              <p className="text-emerald-400 text-[10px] uppercase tracking-wider font-semibold">User Jurisdiction</p>
              <p className="text-white text-sm font-medium">{user.userCountry}</p>
            </div>
            
            <button 
              onClick={onLogout} 
              disabled={isGlobalDisable}
              className="glass rounded-xl px-4 py-2.5 text-slate-400 hover:text-white text-sm font-medium border border-white/[0.08] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Log Out
            </button>
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <StatTile label="Total Entities" value={entities.length} color="text-indigo-400" />
          <StatTile label="Success" value={successCount} color="text-emerald-400" />
          <StatTile label="In Progress" value={inProgressCount} color="text-blue-400" />
          <StatTile label="Failed" value={failedCount} color="text-red-400" />
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-white/5 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-1 h-5 rounded-full bg-gradient-to-b from-indigo-400 to-violet-500" />
            <h2 className="text-white font-semibold text-base">Monitored Entities</h2>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateToOnboarding}
              disabled={isGlobalDisable}
              className="btn-primary rounded-xl px-4 py-2 text-white text-sm font-medium flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Add Entity
            </button>
          </div>
        </div>

        {/* Global Alert for disabled UI */}
        {isGlobalDisable && (
          <div className="mb-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm flex items-center gap-3">
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Actions are temporarily disabled while compliance verification is in progress.
          </div>
        )}

        {/* Entity Grid */}
        {entities.length === 0 ? (
          <div className="glass rounded-3xl p-12 text-center border-dashed border-white/10 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">No entities yet</h3>
            <p className="text-slate-400 text-sm max-w-sm mb-6">
              Start by adding a person or company to monitor their compliance status across jurisdictions.
            </p>
            <button onClick={onNavigateToOnboarding} disabled={isGlobalDisable} className="btn-primary rounded-xl px-6 py-3 text-white text-sm font-medium disabled:opacity-50">
              Onboard First Entity
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {entities.map(entity => (
              <EntityCard key={entity.id} entity={entity} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
