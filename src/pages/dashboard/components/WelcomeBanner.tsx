import React from "react";

interface WelcomeBannerProps {
  username: string;
  onCreateRoom: () => void;
  onJoinRoom: () => void;
}

export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({
  username,
  onCreateRoom,
  onJoinRoom,
}) => {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-6 shadow-sm">
      {/* Decorative dots to mimic editor/window buttons */}
      <div className="absolute left-4 top-4 flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-500/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/40" />
      </div>

      <div className="mt-4 font-mono">
        <div className="text-slate-400">
          <span className="text-emerald-500 font-semibold">$ login_success</span> --user={username}
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl flex items-center gap-1.5">
          <span>&gt; Welcome back,</span>
          <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent font-extrabold">
            {username}
          </span>
          <span className="inline-block h-6 w-1.5 bg-cyan-400 animate-pulse" />
        </h1>
        <p className="mt-2 text-xs text-slate-500 max-w-lg leading-relaxed">
          Platform status: <span className="text-emerald-400">ONLINE</span>. Execute actions below to initiate battle rooms.
        </p>
      </div>

      {/* Coder Action Buttons */}
      <div className="mt-8 flex flex-wrap gap-4 font-mono">
        <button
          onClick={onCreateRoom}
          className="group relative flex items-center gap-2 rounded border border-cyan-500/30 bg-cyan-500/5 px-4 py-2 text-xs font-semibold text-cyan-400 transition hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-500 hover:shadow-[0_0_10px_rgba(6,182,212,0.15)]"
        >
          <span>+</span>
          <span>create_lobby()</span>
        </button>

        <button
          onClick={onJoinRoom}
          className="group relative flex items-center gap-2 rounded border border-slate-800 bg-slate-900/40 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-slate-800/80 hover:text-slate-100 hover:border-slate-700"
        >
          <span>&gt;</span>
          <span>join_with_code()</span>
        </button>
      </div>
    </div>
  );
};
