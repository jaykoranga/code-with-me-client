export interface RoomItem {
  id: string;
  name: string;
  inviteCode: string;
  numberOfUsers: number;
  maxParticipants: number;
  difficulty: "easy" | "medium" | "hard";
  status: "waiting" | "active" | "completed";
  createdByUsername: string;
  role?: "creator" | "member";
}

export const mockPublicRooms: Omit<RoomItem, "role">[] = [
  {
    id: "room_01",
    name: "React Masters Duel",
    inviteCode: "RMDUEL",
    numberOfUsers: 2,
    maxParticipants: 5,
    difficulty: "medium",
    status: "waiting",
    createdByUsername: "coder_alice",
  },
  {
    id: "room_02",
    name: "Algorithm Sprint #4",
    inviteCode: "ALGSPR",
    numberOfUsers: 4,
    maxParticipants: 5,
    difficulty: "hard",
    status: "waiting",
    createdByUsername: "stack_overflow_god",
  },
  {
    id: "room_03",
    name: "Beginners Sandbox",
    inviteCode: "BEGSB",
    numberOfUsers: 1,
    maxParticipants: 2,
    difficulty: "easy",
    status: "waiting",
    createdByUsername: "junior_dev_99",
  },
  {
    id: "room_04",
    name: "One on One Speedrun",
    inviteCode: "SPEED1",
    numberOfUsers: 1,
    maxParticipants: 2,
    difficulty: "medium",
    status: "waiting",
    createdByUsername: "javascript_ninja",
  },
];

export const getMockMyRooms = (username: string): RoomItem[] => [
  {
    id: "room_user_01",
    name: "Jason's Practice Arena",
    inviteCode: "JASONP",
    numberOfUsers: 1,
    maxParticipants: 2,
    difficulty: "medium",
    status: "waiting",
    createdByUsername: username,
    role: "creator",
  },
  {
    id: "room_user_02",
    name: "Championship Qualifiers",
    inviteCode: "CHAMPQ",
    numberOfUsers: 3,
    maxParticipants: 5,
    difficulty: "hard",
    status: "active",
    createdByUsername: "pro_coder_2026",
    role: "member",
  },
];
