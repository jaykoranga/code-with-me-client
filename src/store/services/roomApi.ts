import { Api } from "./Api";
import { RoomDetails } from "../slices/roomSlice";

export interface CreateRoomRequest {
  difficulty: string;
  maxParticipants: number;
}

export interface JoinRoomRequest {
  inviteCode: string;
}

export interface RoomResponse {
  message: string;
  room: RoomDetails;
}

export const roomApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createRoom: builder.mutation<RoomResponse, CreateRoomRequest>({
      query: (body) => ({
        url: "room",
        method: "POST",
        body,
      }),
    }),
    joinRoom: builder.mutation<RoomResponse, JoinRoomRequest>({
      query: ({ inviteCode }) => ({
        url: `room/join/${inviteCode}`,
        method: "POST",
      }),
    }),
    getRoom: builder.query<{ room: RoomDetails }, string>({
      query: (roomId) => `room/get/${roomId}`,
    }),
    leaveRoom: builder.mutation<{ room: RoomDetails }, string>({
      query: (roomId) => ({
        url: `room/leave/${roomId}`,
        method: "POST",
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useCreateRoomMutation,
  useJoinRoomMutation,
  useGetRoomQuery,
  useLeaveRoomMutation,
} = roomApi;
