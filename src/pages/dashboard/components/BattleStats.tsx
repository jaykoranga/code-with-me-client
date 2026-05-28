import React from "react";

interface BattleStatsProps {
  totalMatches: number;
  wins: number;
  losses: number;
}

export const BattleStats: React.FC<BattleStatsProps> = ({
  totalMatches,
  wins,
  losses,
}) => {
  const winRate = totalMatches > 0 ? Math.round((wins / totalMatches) * 100) : 0;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 shadow-sm flex flex-col justify-between font-mono">
      <div>
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-900 pb-3 mb-4">
          <span>SYS_METRICS // CORE</span>
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse" />
        </div>

        <div className="grid grid-cols-3 gap-4 text-center mt-2">
          <div className="border-r border-slate-900">
            <div className="text-2xl font-bold text-slate-100">{totalMatches}</div>
            <div className="text-[10px] uppercase text-slate-500 tracking-wider mt-1">matches</div>
          </div>
          <div className="border-r border-slate-900">
            <div className="text-2xl font-bold text-emerald-400">{wins}</div>
            <div className="text-[10px] uppercase text-slate-500 tracking-wider mt-1">victories</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-rose-500">{losses}</div>
            <div className="text-[10px] uppercase text-slate-500 tracking-wider mt-1">defeats</div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="tracking-wide">WIN_RATE_ACCURACY</span>
          <span className="text-cyan-400 font-bold">{winRate}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full rounded-full bg-slate-900 overflow-hidden border border-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
            style={{ width: `${winRate}%` }}
          />
        </div>
      </div>
    </div>
  );
};
