import { Api } from "./Api";
import { RoomDetails } from "../slices/roomSlice";

export interface CreateRoomRequest {
  difficulty: string;
  maxParticipants: number;
  numberOfQuestions?: number;
  matchDuration?: number;
}

export interface JoinRoomRequest {
  inviteCode: string;
}

export interface RoomResponse {
  message: string;
  room: RoomDetails;
}
export interface isParticipantRequest {
  roomId: string;
}
export interface isParticipantResponse {
  message: string;
  isParticipant: boolean;
}

export const roomApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createRoom: builder.mutation<RoomResponse, CreateRoomRequest>({
      query: (body) => ({
        url: "room",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Room"],
    }),
    joinRoom: builder.mutation<RoomResponse, JoinRoomRequest>({
      query: ({ inviteCode }) => ({
        url: `room/join/${inviteCode}`,
        method: "POST",
      }),
    }),
    getRoom: builder.query<{ room: RoomDetails }, string>({
      query: (roomId) => `room/get/${roomId}`,
      providesTags: ["Room"],
    }),
    getMyRooms: builder.query<{ rooms: RoomDetails[] }, void>({
      query: () => "room/created",
      providesTags: ["Room"],
    }),
    getJoinedRooms: builder.query<{ rooms: RoomDetails[] }, void>({
      query: () => "room/joined",
      providesTags: ["Room"],  
    }),
    leaveRoom: builder.mutation<{ room: RoomDetails }, string>({
      query: (roomId) => ({
        url: `room/leave/${roomId}`,
        method: "POST",
      }),
      invalidatesTags: ["Room"],
    }),
    isParticipant: builder.query<isParticipantResponse, isParticipantRequest>({
      query: ({ roomId }) => `room/is-participant/${roomId}`,
      providesTags: ["Room"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useCreateRoomMutation,
  useJoinRoomMutation,
  useGetRoomQuery,
  useLeaveRoomMutation,
  useGetMyRoomsQuery,
  useGetJoinedRoomsQuery,
  useIsParticipantQuery,
  useLazyIsParticipantQuery,
} = roomApi;
