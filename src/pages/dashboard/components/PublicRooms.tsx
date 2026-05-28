import React from "react";
import { RoomItem } from "../../../data/mockDashboardData";

interface PublicRoomsProps {
  rooms: Omit<RoomItem, "role">[];
  onViewAll: () => void;
  onJoinRoom: (roomId: string, inviteCode: string) => void;
}

export const PublicRooms: React.FC<PublicRoomsProps> = ({
  rooms,
  onViewAll,
  onJoinRoom,
}) => {
  return (
    <section className="flex flex-col rounded-xl border border-slate-800 bg-slate-950 p-5 shadow-sm">
      {/* Header Panel */}
      <div className="mb-4 flex items-center justify-between border-b border-slate-900 pb-3 font-mono">
        <div className="flex items-center gap-2">
          <span className="text-cyan-400 font-bold text-xs">[02]</span>
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-200">
            Public Rooms
          </h2>
          <span className="rounded bg-slate-900 border border-slate-800 px-2 py-0.5 text-[10px] text-slate-500 font-semibold">
            {rooms.length} online
          </span>
        </div>
        <button
          onClick={onViewAll}
          className="text-[11px] font-bold text-cyan-400 hover:text-cyan-300 transition hover:underline"
        >
          view_all()
        </button>
      </div>

      {/* Scrolling Container */}
      <div className="flex flex-col gap-3.5 max-h-[440px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        {rooms.length === 0 ? (
          <div className="py-12 text-center text-xs font-mono text-slate-600 border border-dashed border-slate-900 rounded-lg">
            NO_PUBLIC_ROOMS_AVAILABLE
          </div>
        ) : (
          rooms.map((room) => (
            <div
              key={room.id}
              className="group relative flex flex-col justify-between rounded border border-slate-900 bg-slate-900/10 p-4 transition hover:border-slate-800 hover:bg-slate-900/30"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-200 tracking-tight font-mono group-hover:text-cyan-450 transition">
                    &gt; {room.name}
                  </h3>
                  <p className="mt-1 text-[10px] font-mono text-slate-550">
                    HOST: @{room.createdByUsername}
                  </p>
                </div>
                
                {/* Outlined Difficulty Badge */}
                <span
                  className={`rounded px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase border ${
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

              <div className="mt-5 flex items-center justify-between border-t border-slate-900/40 pt-3 font-mono">
                <span className="text-[10px] text-slate-500 flex items-center gap-1">
                  CAPACITY: {room.numberOfUsers}/{room.maxParticipants}
                </span>
                
                <button
                  onClick={() => onJoinRoom(room.id, room.inviteCode)}
                  className="rounded bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-cyan-400 border border-slate-800 transition hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-500"
                >
                  join_lobby()
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
