import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

export const ROOM_STATUS = {
  IDLE: "idle",
  LOADING: "loading",
  SUCCESS: "success",
  ERROR: "error",
} as const;

export type RoomStatus = (typeof ROOM_STATUS)[keyof typeof ROOM_STATUS];

export interface RoomDetails {
  id: string;
  name: string;
  inviteCode: string;
  numberOfUsers: number;
  numberOfQuestions: number;
  matchDuration: number;
  status: string;
  createdBy: string;
  participants: string[];
  maxParticipants: number;
  difficulty: string;
  timestamp: string;
  matchID: string;
}

export interface RoomState {
  currentRoom: RoomDetails | null;
  status: RoomStatus;
  error: string | null;
}

const initialState: RoomState = {
  currentRoom: null,
  status: ROOM_STATUS.IDLE,
  error: null,
};

const roomSlice = createSlice({
  name: "room",
  initialState,
  reducers: {
    setCurrentRoom: (state, action: PayloadAction<RoomDetails | null>) => {
      state.currentRoom = action.payload;
      state.status = ROOM_STATUS.SUCCESS;
      state.error = null;
    },
    setRoomStatus: (state, action: PayloadAction<RoomStatus>) => {
      state.status = action.payload;
    },
    setRoomError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.status = ROOM_STATUS.ERROR;
    },
    clearCurrentRoom: (state) => {
      state.currentRoom = null;
      state.status = ROOM_STATUS.IDLE;
      state.error = null;
    },
    resetRoomState: () => initialState,
  },
});

export const {
  setCurrentRoom,
  setRoomStatus,
  setRoomError,
  clearCurrentRoom,
  resetRoomState,
} = roomSlice.actions;

export const getRoomState = (state: RootState) => state.room;
export const getCurrentRoom = (state: RootState) => state.room.currentRoom;
export const getRoomStatus = (state: RootState) => state.room.status;
export const getRoomError = (state: RootState) => state.room.error;

export default roomSlice.reducer;
