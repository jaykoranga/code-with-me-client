import React from "react";
import { RoomItem } from "../../../data/mockDashboardData";

interface MyActiveRoomsProps {
  rooms: RoomItem[];
  onViewAll: () => void;
  onEnterRoom: (roomId: string, status: string) => void;
}

export const MyActiveRooms: React.FC<MyActiveRoomsProps> = ({
  rooms,
  onViewAll,
  onEnterRoom,
}) => {
  return (
    <section className="flex flex-col rounded-xl border border-slate-800 bg-slate-950 p-5 shadow-sm">
      {/* Header Panel */}
      <div className="mb-4 flex items-center justify-between border-b border-slate-900 pb-3 font-mono">
        <div className="flex items-center gap-2">
          <span className="text-cyan-400 font-bold text-xs">[01]</span>
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-200">
            My Active Rooms
          </h2>
          <span className="rounded bg-slate-900 border border-slate-800 px-2 py-0.5 text-[10px] text-slate-500 font-semibold">
            {rooms.length} active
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
            NO_ACTIVE_LOBBIES_FOUND
          </div>
        ) : (
          rooms.map((room) => (
            <div
              key={room.id}
              className="group relative flex flex-col justify-between rounded border border-slate-900 bg-slate-900/10 p-4 transition hover:border-slate-800 hover:bg-slate-900/30"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-bold text-slate-200 tracking-tight font-mono">
                      &gt; {room.name}
                    </h3>
                    <span className="rounded border border-slate-800 bg-slate-950 px-1 py-0.5 text-[9px] font-mono text-slate-500 uppercase">
                      {room.role}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] font-mono text-slate-500">
                    CODE: <span className="bg-slate-900/80 px-1.5 py-0.5 rounded border border-slate-850 text-cyan-400 font-bold text-[10px]">{room.inviteCode}</span>
                  </p>
                </div>

                {/* Pulsing Coder Status */}
                <div className="flex items-center gap-1.5 font-mono">
                  {room.status === "active" ? (
                    <>
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500"></span>
                      </span>
                      <span className="text-[9px] font-bold text-rose-400 uppercase tracking-wider">
                        LIVE
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                        LOBBY
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-900/40 pt-3 font-mono">
                <span className="text-[10px] text-slate-500">
                  USERS: {room.numberOfUsers}/{room.maxParticipants}
                </span>

                <button
                  onClick={() => onEnterRoom(room.id, room.status)}
                  className={`rounded px-2.5 py-1 text-[10px] font-semibold border transition ${
                    room.status === "active"
                      ? "bg-rose-500/10 text-rose-400 border-rose-500/20 hover:bg-rose-500 hover:text-slate-950 hover:border-rose-500 hover:shadow-[0_0_8px_rgba(244,63,94,0.15)]"
                      : "bg-slate-900 text-slate-350 border-slate-800 hover:bg-slate-800 hover:text-slate-100"
                  }`}
                >
                  {room.status === "active" ? "enter_battle()" : "enter_lobby()"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
