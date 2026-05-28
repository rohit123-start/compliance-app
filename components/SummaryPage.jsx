'use client';

import { StatusBadge, getScore } from './shared';

function ScoreRing({ score }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let color = 'text-red-500';
  if (score >= 40) color = 'text-amber-500';
  if (score >= 80) color = 'text-emerald-500';

  return (
    <div className="relative w-28 h-28 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} className="stroke-slate-700/50" strokeWidth="8" fill="none" />
        <circle
          cx="50" cy="50" r={radius}
          className={`stroke-current ${color} transition-all duration-1000 ease-out`}
          strokeWidth="8" fill="none" strokeLinecap="round"
          style={{ strokeDasharray: circumference, strokeDashoffset }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-white">{score}<span className="text-sm text-slate-400">%</span></span>
      </div>
    </div>
  );
}

export default function SummaryPage({ user, entities, onBack, onNavigateToEntity }) {
  
  const overallScore = entities.length > 0 
    ? Math.round(
        entities.reduce((acc, e) => {
          let s = getScore(e.entityCompliance.checks);
          if (e.userCompliance) s = (s + getScore(e.userCompliance.checks)) / 2;
          return acc + s;
        }, 0) / entities.length
      )
    : 0;

  return (
    <div className="min-h-screen px-4 py-8 animate-fade-in">
      <div className="max-w-5xl mx-auto">
        
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm mb-6">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back to Dashboard
        </button>

        {/* Top Summary Banner */}
        <div className="glass rounded-3xl p-8 mb-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]" />
          
          <div className="flex-shrink-0 relative z-10">
            <ScoreRing score={overallScore} />
          </div>

          <div className="flex-1 relative z-10 text-center md:text-left">
            <h1 className="text-3xl font-bold text-white mb-2">Portfolio Summary</h1>
            <p className="text-slate-400 text-sm max-w-lg mx-auto md:mx-0">
              Overview of all managed entities for <strong className="text-white">{user.username}</strong>. 
              Dual-jurisdiction logic active where user country ({user.userCountry}) differs from entity country.
            </p>
          </div>

          <div className="flex gap-4 relative z-10">
            <div className="text-center md:text-right">
              <p className="text-slate-500 text-xs mb-1">Total Entities</p>
              <p className="text-2xl font-bold text-white">{entities.length}</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-slate-500 text-xs mb-1">Verified</p>
              <p className="text-2xl font-bold text-emerald-400">
                {entities.filter(e => e.finalStatus === 'Verified').length}
              </p>
            </div>
          </div>
        </div>

        {/* Details Table */}
        <div className="glass rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/5 bg-white/[0.02]">
            <h2 className="text-white font-semibold">Entity Breakdown</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-white/[0.02] border-b border-white/5">
                <tr>
                  <th className="px-6 py-4 font-medium tracking-wider">Entity</th>
                  <th className="px-6 py-4 font-medium tracking-wider">Entity Country</th>
                  <th className="px-6 py-4 font-medium tracking-wider">User Country</th>
                  <th className="px-6 py-4 font-medium tracking-wider">Final Status</th>
                  <th className="px-6 py-4 font-medium tracking-wider">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {entities.map(entity => {
                  let totalScore = getScore(entity.entityCompliance.checks);
                  let count = 1;
                  if (entity.userCompliance) {
                    totalScore += getScore(entity.userCompliance.checks);
                    count++;
                  }
                  const score = Math.round(totalScore / count);
                  const isSameCountry = entity.entityCountry === entity.userCountry;

                  return (
                    <tr key={entity.id} className="hover:bg-white/[0.02] transition-colors cursor-pointer group" onClick={() => onNavigateToEntity(entity.id)}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 flex-shrink-0 transition-colors">
                            <span className="font-bold text-xs">{entity.entityName.charAt(0)}</span>
                          </div>
                          <div>
                            <div className="font-medium text-white">{entity.entityName}</div>
                            <div className="text-[10px] text-slate-500 uppercase tracking-wider">{entity.entityType}</div>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span>{entity.entityCompliance.flag}</span>
                          <span className="text-slate-300">{entity.entityCountry}</span>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4 whitespace-nowrap">
                        {isSameCountry ? (
                          <span className="text-slate-500 text-xs italic">Same as Entity</span>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span>{entity.userCompliance?.flag || '🌍'}</span>
                            <span className="text-slate-300">{entity.userCountry}</span>
                          </div>
                        )}
                      </td>
                      
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={entity.finalStatus} />
                      </td>
                      
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <span className="text-white font-medium w-8">{score}%</span>
                          <div className="w-20 h-1.5 rounded-full bg-white/5 overflow-hidden hidden sm:block">
                            <div 
                              className={`h-full rounded-full transition-all duration-700 ${
                                score >= 80 ? 'bg-emerald-500' : score >= 40 ? 'bg-amber-500' : 'bg-red-500'
                              }`} 
                              style={{ width: `${score}%` }}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {entities.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                      No entities added yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
