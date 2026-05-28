import React from "react";
import { Link } from "react-router-dom";
import { RoomItem } from "../../../data/mockDashboardData";

interface LandingPreviewProps {
  loginRoute: string;
  registerRoute: string;
  publicRooms: Omit<RoomItem, "role">[];
}

export const LandingPreview: React.FC<LandingPreviewProps> = ({
  loginRoute,
  registerRoute,
  publicRooms,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center font-mono">
      {/* Terminal Hero Panel */}
      <div className="relative mb-10 w-full max-w-3xl overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-10 shadow-sm">
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-900 pb-3 mb-6">
          <span>SYS_INIT // BOOTSTRAP</span>
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
        </div>

        <div className="text-left text-xs text-slate-400 mb-6 space-y-1">
          <div>$ init --platform=multiplayer_coding</div>
          <div className="text-slate-500">Loading code assets... OK</div>
          <div className="text-slate-500">Establishing secure sandbox... OK</div>
          <div>&gt; ready_to_combat: true</div>
        </div>

        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-100">
          Ready to <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Compile & Combat</span>?
        </h1>
        <p className="mx-auto mb-8 max-w-lg text-xs leading-relaxed text-slate-500">
          Create dynamic sandbox lobbies, invite opponent developers, and race to solve competitive algorithms. Real-time executions, test suite matching.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to={loginRoute}
            className="rounded border border-cyan-500 bg-cyan-500/10 px-5 py-2.5 text-xs font-semibold text-cyan-400 transition hover:bg-cyan-500 hover:text-slate-950 hover:shadow-[0_0_10px_rgba(6,182,212,0.15)]"
          >
            connect_session()
          </Link>
          <Link
            to={registerRoute}
            className="rounded border border-slate-800 bg-slate-900/40 px-5 py-2.5 text-xs font-semibold text-slate-350 transition hover:bg-slate-800 hover:text-slate-100 hover:border-slate-700"
          >
            register_account()
          </Link>
        </div>
      </div>

      {/* Read-Only Preview grid */}
      <div className="w-full text-left max-w-3xl">
        <div className="mb-4 flex items-center gap-2 border-b border-slate-900 pb-3">
          <span className="text-slate-500 text-xs font-bold">&gt;_</span>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Active Combat Rooms
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {publicRooms.slice(0, 2).map((room) => (
            <div
              key={room.id}
              className="relative overflow-hidden rounded border border-slate-900 bg-slate-900/5 p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-300">&gt; {room.name}</h3>
                <span
                  className={`rounded px-1.5 py-0.5 text-[8px] font-bold uppercase border ${
                    room.difficulty === "easy"
                      ? "bg-emerald-950/20 text-emerald-450 border-emerald-500/20"
                      : room.difficulty === "medium"
                      ? "bg-amber-950/20 text-amber-450 border-amber-500/20"
                      : "bg-rose-950/20 text-rose-450 border-rose-500/20"
                  }`}
                >
                  {room.difficulty}
                </span>
              </div>
              <p className="mt-1 text-[10px] text-slate-650">Host: @{room.createdByUsername}</p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-900/40 pt-2.5">
                <span className="text-[10px] text-slate-550">
                  Players: {room.numberOfUsers}/{room.maxParticipants}
                </span>
                <Link
                  to={loginRoute}
                  className="text-[10px] font-bold text-cyan-400 hover:text-cyan-300 transition hover:underline"
                >
                  login_to_join()
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
