import { useAppSelector, useAppDispatch } from "../../store/hooks";
import { getAuth } from "../../store/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { mockPublicRooms } from "../../data/mockDashboardData";
import { WelcomeBanner } from "./components/WelcomeBanner";
import { BattleStats } from "./components/BattleStats";
import { MyActiveRooms } from "./components/MyActiveRooms";
import { PublicRooms } from "./components/PublicRooms";
import { LandingPreview } from "./components/LandingPreview";
import { useState } from "react";
import { setCurrentRoom } from "../../store/slices/roomSlice";
import { useCreateRoomMutation, useJoinRoomMutation, useGetMyRoomsQuery, useGetJoinedRoomsQuery, useLazyIsParticipantQuery } from "../../store/services/roomApi";
import { CreateRoomModal } from "./components/CreateRoomModal";
import { JoinRoomModal } from "./components/JoinRoomModal";
import { RoomItem } from "../../data/mockDashboardData";

function DashboardPage() {
  const auth = useAppSelector(getAuth);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // Modal Open/Close States
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);

  // Modal Error States
  const [createError, setCreateError] = useState<string | null>(null);
  const [joinError, setJoinError] = useState<string | null>(null);

  // RTK Query Mutations
  const [createRoom, { isLoading: isCreating }] = useCreateRoomMutation();
  const [joinRoom, { isLoading: isJoining }] = useJoinRoomMutation();
  const [triggerIsParticipant] = useLazyIsParticipantQuery();

  // Fetch user's created and joined rooms from the API
  const { data: createdRoomsData } = useGetMyRoomsQuery(undefined, { skip: !auth.isLoggedIn });
  const { data: joinedRoomsData } = useGetJoinedRoomsQuery(undefined, { skip: !auth.isLoggedIn });

  const createdRooms = createdRoomsData?.rooms || [];
  const joinedRooms = joinedRoomsData?.rooms || [];

  // Combine both created and joined rooms into a unified RoomItem array without duplicates
  const myRooms: RoomItem[] = [...createdRooms].map(r => ({
    id: r.id,
    name: r.name,
    inviteCode: r.inviteCode,
    numberOfUsers: r.numberOfUsers,
    maxParticipants: r.maxParticipants,
    difficulty: r.difficulty as "easy" | "medium" | "hard",
    status: r.status as "waiting" | "active" | "completed",
    createdByUsername: r.createdBy === auth.user?.id ? (auth.user?.userName || "You") : "Creator",
    role: "creator"
  }));

  joinedRooms.forEach((r) => {
    if (!myRooms.some((cr) => cr.id === r.id)) {
      myRooms.push({
        id: r.id,
        name: r.name,
        inviteCode: r.inviteCode,
        numberOfUsers: r.numberOfUsers,
        maxParticipants: r.maxParticipants,
        difficulty: r.difficulty as "easy" | "medium" | "hard",
        status: r.status as "waiting" | "active" | "completed",
        createdByUsername: r.createdBy === auth.user?.id ? (auth.user?.userName || "You") : "Creator",
        role: "member"
      });
    }
  });

  // User Stats
  const totalMatches = auth.user?.totalMatch || 0;
  const wins = auth.user?.wins || 0;
  const losses = auth.user?.loss || 0;

  const handleAction = (path: string) => {
    navigate(path);
  };

  const handleEnterRoom = async(roomId: string) => {
     try {
      const query = await triggerIsParticipant({ roomId }).unwrap();
      if(query.isParticipant){
        navigate(`/room/${roomId}`);
      } else {
        setIsJoinOpen(true);
      }
     } catch (error) {
      console.error("Error checking participant status:", error);
     }
  };

  // Handle Room Creation
  const handleCreateRoomSubmit = async (
    difficulty: string,
    maxParticipants: number,
    numberOfQuestions: number,
    matchDuration: number
  ) => {
    try {
      setCreateError(null);
      const response = await createRoom({
        difficulty,
        maxParticipants,
        numberOfQuestions,
        matchDuration,
      }).unwrap();
      dispatch(setCurrentRoom(response.room));
      console.log("room is created", response);
      setIsCreateOpen(false);
      navigate(`/room/${response.room.id}`);
    } catch (err: any) {
      console.error("Create Room Error:", err);
      if (err.status === "FETCH_ERROR") {
        setCreateError("Unable to connect to the server. Please check if the backend server is running.");
      } else {
        setCreateError(err.data?.message || "Failed to create room. Please try again.");
      }
    }
  };

  // Handle Joining Room by Invite Code
  const handleJoinRoomSubmit = async (inviteCode: string) => {
    try {
      setJoinError(null);
      console.log("function is triggering ")
      const response = await joinRoom({ inviteCode }).unwrap();
      console.log("room is joined", response)
      dispatch(setCurrentRoom(response.room));
      setIsJoinOpen(false);
      navigate(`/room/${response.room.id}`);
    } catch (err: any) {
      console.error("Join Room Error:", err);
      if (err.status === "FETCH_ERROR") {
        setJoinError("Unable to connect to the server. Please check if the backend server is running.");
      } else {
        setJoinError(err.data?.message || "Failed to join room. Please check if the code is correct.");
      }
    }
  };

  // Quick Action from Public Rooms grid
  const handleQuickJoin = async (_roomId: string, inviteCode: string) => {
    try {
      const response = await joinRoom({ inviteCode }).unwrap();
      dispatch(setCurrentRoom(response.room));
      navigate(`/room/${response.room.id}`);
    } catch (err: any) {
      console.error("Quick Join Error:", err);
      const msg = err.data?.message || "Failed to join room. Check if the room is full.";
      alert(`[ERROR] join_lobby: ${msg}`);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center">
      <div className="w-full max-w-5xl px-6 py-12">
        {!auth.isLoggedIn ? (
          /* Guest View Landing Page */
          <LandingPreview
            loginRoute={ROUTES.login}
            registerRoute={ROUTES.signIn}
            publicRooms={mockPublicRooms}
          />
        ) : (
          /* Authenticated User Workspace */
          <div className="space-y-8">
            {/* Header section combining greeting and stats */}
            <div className="grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2">
                <WelcomeBanner
                  username={auth.user?.userName || "Developer"}
                  onCreateRoom={() => setIsCreateOpen(true)}
                  onJoinRoom={() => setIsJoinOpen(true)}
                />
              </div>
              <BattleStats
                totalMatches={totalMatches}
                wins={wins}
                losses={losses}
              />
            </div>

            {/* Split layout: My Rooms vs Public Rooms */}
            <div className="grid gap-8 md:grid-cols-1">
              <MyActiveRooms
                rooms={myRooms}
                onViewAll={() => handleAction("/my-rooms")}
                onEnterRoom={handleEnterRoom}
              />
              {/* <PublicRooms
                rooms={mockPublicRooms}
                onViewAll={() => handleAction("/public-rooms")}
                onJoinRoom={handleQuickJoin}
              /> */}
            </div>
          </div>
        )}
      </div>

      {/* Create Room Modal */}
      <CreateRoomModal
        isOpen={isCreateOpen}
        onClose={() => {
          setIsCreateOpen(false);
          setCreateError(null);
        }}
        onSubmit={handleCreateRoomSubmit}
        isLoading={isCreating}
        errorMsg={createError}
      />

      {/* Join Room Modal */}
      <JoinRoomModal
        isOpen={isJoinOpen}
        onClose={() => {
          setIsJoinOpen(false);
          setJoinError(null);
        }}
        onSubmit={handleJoinRoomSubmit}
        isLoading={isJoining}
        errorMsg={joinError}
      />
    </main>
  );
}

export default DashboardPage;
