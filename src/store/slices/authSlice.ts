import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

export const STATUS = {
  IDLE: "idle",
  LOADING: "loading",
  SUCCESS: "success",
  ERROR: "error",
} as const;

export type Status = (typeof STATUS)[keyof typeof STATUS];

export interface User {
  id: string | null;
  email: string | null;
  userName: string | null;
  about: string;
  profilePic: string | null;
  totalMatch: number;
  wins: number;
  loss: number;
}

export interface AuthState {
  user: User | null;
  isLoggedIn:boolean;
  status: Status;
}

export interface AuthSessionPayload {

  user: User;
  isLoggedIn:boolean;
  status?: Status;
}

const defaultUser: User = {
  id: null,
  email: null,
  userName: null,
  about: "",
  profilePic: null,
  totalMatch: 0,
  wins: 0,
  loss: 0,
};

const initialState: AuthState = {
  user: defaultUser,
  isLoggedIn:false,
  status: STATUS.IDLE,
};

const ensureUser = (state: AuthState): User => {
  if (!state.user) {
    state.user = { ...defaultUser };
  }

  return state.user;
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthSession: (state, action: PayloadAction<AuthSessionPayload>) => {
     
      state.user = action.payload.user;
      state.status = action.payload.status ?? STATUS.SUCCESS;
      state.isLoggedIn=action.payload.isLoggedIn
    },
  
   
    setUserName: (state, action: PayloadAction<string | null>) => {
      ensureUser(state).userName = action.payload;
    },
    setAbout: (state, action: PayloadAction<string>) => {
      ensureUser(state).about = action.payload;
    },
    setProfilePic: (state, action: PayloadAction<string | null>) => {
      ensureUser(state).profilePic = action.payload;
    },
    setTotalMatch: (state, action: PayloadAction<number>) => {
      ensureUser(state).totalMatch = action.payload;
    },
    setWins: (state, action: PayloadAction<number>) => {
      ensureUser(state).wins = action.payload;
    },
    setLoss: (state, action: PayloadAction<number>) => {
      ensureUser(state).loss = action.payload;
    },
    setStatus: (state, action: PayloadAction<Status>) => {
      state.status = action.payload;
    },
    resetAuthState: () => initialState,
  },
});

export const {
  setAuthSession,

  setUserName,
  setAbout,
  setProfilePic,
  setTotalMatch,
  setWins,
  setLoss,
  setStatus,
  resetAuthState,
} = authSlice.actions;

export const getAuth = (state: RootState) => state.auth;

export const getStatus = (state: RootState) => state.auth.status;
export const getUser = (state: RootState) => state.auth.user;
export const getUserId = (state: RootState) => state.auth.user?.id ?? null;
export const getEmail = (state: RootState) => state.auth.user?.email ?? null;
export const getUserName = (state: RootState) => state.auth.user?.userName ?? null;
export const getAbout = (state: RootState) => state.auth.user?.about ?? "";
export const getProfilePic = (state: RootState) => state.auth.user?.profilePic ?? null;
export const getTotalMatch = (state: RootState) => state.auth.user?.totalMatch ?? 0;
export const getWins = (state: RootState) => state.auth.user?.wins ?? 0;
export const getLoss = (state: RootState) => state.auth.user?.loss ?? 0;

export default authSlice.reducer;
