import { useParams, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { getCurrentRoom, clearCurrentRoom, setCurrentRoom } from "../store/slices/roomSlice";
import { getAuth } from "../store/slices/authSlice";
import { useEffect } from "react";
import { ROUTES } from "../constants/routes";
import { useGetRoomQuery, useLeaveRoomMutation } from "../store/services/roomApi";
import { useInitiateMatchmakingMutation } from "../store/services/matchApi";

function LobbyPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const auth = useAppSelector(getAuth);
  const room = useAppSelector(getCurrentRoom);

  // Fetch room details from the API - poll every 3 seconds to check for start status
  const { data: fetchedRoom, error: fetchError, isLoading: isRoomLoading } = useGetRoomQuery(roomId || "", {
    skip: !roomId,
    pollingInterval: 3000,
  });

  const [initiateMatchmaking, { isLoading: isStarting }] = useInitiateMatchmakingMutation();
  const [leaveRoom] = useLeaveRoomMutation();

  // Redirect to login if user is unauthenticated and auth state loaded
  useEffect(() => {
    if (auth.status !== "loading" && auth.status !== "idle" && !auth.isLoggedIn) {
      navigate(ROUTES.login);
    }
  }, [auth.isLoggedIn, auth.status, navigate]);

  // Populate room details in Redux when fetched successfully
  useEffect(() => {
    if (fetchedRoom?.room) {
      dispatch(setCurrentRoom(fetchedRoom.room));
    }
  }, [fetchedRoom, dispatch]);

  // Redirect all players in the lobby to the battle page once room status becomes active
  useEffect(() => {
    if (room?.status === "active" && room?.matchID) {
      navigate(`/battle/${roomId}`);
    }
  }, [room?.status, room?.matchID, roomId, navigate]);

  const handleStartBattle = async () => {
    try {
      await initiateMatchmaking({ roomId: roomId || "" }).unwrap();
      navigate(`/battle/${roomId}`);
    } catch (e: any) {
      console.error("Error starting match:", e);
      alert(e?.data?.message || "Failed to start match");
    }
  };

  const handleLeaveLobby = async () => {
    try {
      await leaveRoom(roomId || "").unwrap();
      dispatch(clearCurrentRoom());
      navigate("/");
    } catch (e: any) {
      console.error("Error leaving room:", e);
    }
  };

  // Styled colors for difficulty pill
  const getDiffColor = (diff: string) => {
    switch (diff.toLowerCase()) {
      case "easy":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/20";
      case "hard":
        return "border-rose-500/30 text-rose-400 bg-rose-950/20";
      default:
        return "border-amber-500/30 text-amber-400 bg-amber-950/20";
    }
  };

  // 1. Loading State
  if (auth.status === "loading" || auth.status === "idle" || (isRoomLoading && !room)) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center font-mono">
        <div className="text-center space-y-4">
          <div className="animate-spin h-8 w-8 text-cyan-400 mx-auto" />
          <p className="text-slate-400 text-xs">$ fetching_lobby_session --room={roomId}...</p>
        </div>
      </main>
    );
  }

  // 2. Error State
  if ((fetchError || !room) && !isRoomLoading) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center font-mono p-6">
        <div className="max-w-md w-full bg-slate-900 border border-rose-900/40 p-6 rounded-lg text-center space-y-4 shadow-2xl">
          <div className="text-rose-500 font-bold text-lg">[STDERR] CONNECTION_FAILED</div>
          <p className="text-slate-400 text-xs font-mono">
            Lobby session could not be established. The room may have been closed or you do not have permission to access it.
          </p>
          <button
            onClick={() => navigate("/")}
            className="py-2 px-4 rounded bg-rose-500 text-slate-950 hover:bg-rose-400 transition-all text-xs font-bold font-mono"
          >
            $ cd ~/dashboard
          </button>
        </div>
      </main>
    );
  }

  // Guaranteed to have room at this point
  const isCreator = room ? String(room.createdBy) === String(auth.user?.id) : false;
  const roomName = room?.name || "";
  const inviteCode = room?.inviteCode || "";
  const difficulty = room?.difficulty || "easy";
  const maxPlayers = room?.maxParticipants || 2;
  const currentCount = room?.numberOfUsers || 1;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 font-mono">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-lg shadow-2xl overflow-hidden">
        {/* Terminal Window Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <button
              onClick={handleLeaveLobby}
              className="w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-600 transition-colors"
              title="Leave"
            />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
          </div>
          <span className="text-slate-400 text-xs">
            session@codewithme: ~/lobby/{roomId}
          </span>
          <div className="w-4" />
        </div>

        {/* Lobby Details Dashboard */}
        <div className="p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-200">{roomName}</h1>
              <p className="text-xs text-slate-500 mt-1">ID: {roomId}</p>
            </div>
            <div className={`px-3 py-1 rounded-full border text-xs text-center font-bold tracking-wider ${getDiffColor(difficulty)}`}>
              {difficulty.toUpperCase()}
            </div>
          </div>

          {/* Metadata Cards Grid */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-slate-950 border border-slate-800/60 rounded">
              <div className="text-[10px] text-slate-500 uppercase">Invite Code</div>
              <div className="text-base font-bold text-cyan-400 mt-1 select-all">{inviteCode}</div>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800/60 rounded">
              <div className="text-[10px] text-slate-500 uppercase">Capacity</div>
              <div className="text-base font-bold text-slate-200 mt-1">{currentCount} / {maxPlayers}</div>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800/60 rounded">
              <div className="text-[10px] text-slate-500 uppercase">Status</div>
              <div className="text-base font-bold text-emerald-400 mt-1 flex items-center justify-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
                <span>WAITING</span>
              </div>
            </div>
          </div>

          {/* Connection Logs Feed */}
          <div className="space-y-2">
            <label className="text-[10px] text-slate-500 uppercase tracking-wider block">
              Lobby Sockets Connection Logs
            </label>
            <div className="p-4 bg-slate-950 border border-slate-800/80 rounded h-40 overflow-y-auto text-xs text-slate-400 space-y-1.5 scrollbar-thin">
              <div>
                <span className="text-slate-600">[23:04:12]</span> system_status: INITIALIZING LOBBY_ROOM:{roomId}
              </div>
              <div>
                <span className="text-slate-600">[23:04:13]</span> listener_started: Listening for Socket.io handshakes...
              </div>
              <div>
                <span className="text-slate-600">[23:04:15]</span> connection_established: {auth.user?.userName || "You"} (role: {isCreator ? "creator" : "member"}) joined.
              </div>
              {currentCount > 1 && (
                <div>
                  <span className="text-slate-600">[23:04:22]</span> connection_established: peer_developer joined the room lobby.
                </div>
              )}
              <div className="flex items-center space-x-1 text-slate-500 animate-pulse pt-2">
                <span>$ listening for incoming events</span>
                <span className="w-1 h-3.5 bg-slate-500 inline-block" />
              </div>
            </div>
          </div>

          {/* Command Prompt Controls */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={handleLeaveLobby}
              className="w-full sm:w-auto py-2 px-4 rounded border border-rose-950 text-rose-400 hover:bg-rose-950/20 transition-all text-xs font-bold"
            >
              [LEAVE_LOBBY]
            </button>

            {isCreator ? (
              <button
                onClick={handleStartBattle}
                disabled={isStarting}
                className="w-full sm:w-auto py-2.5 px-6 rounded bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold transition-all text-xs shadow-[0_0_12px_rgba(16,185,129,0.3)] disabled:opacity-50"
              >
                {isStarting ? "$ starting_match..." : "$ execute start_match"}
              </button>
            ) : (
              <div className="text-xs text-slate-500 italic flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-600 animate-ping" />
                <span>Waiting for creator to issue command: start_match</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default LobbyPage;
