import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import { MatchDetails } from "../services/matchApi";

export const MATCH_STATUS_REDUX = {
  IDLE: "idle",
  LOADING: "loading",
  SUCCESS: "success",
  ERROR: "error",
} as const;

export type MatchStatusRedux = (typeof MATCH_STATUS_REDUX)[keyof typeof MATCH_STATUS_REDUX];

export interface MatchState {
  currentMatch: MatchDetails | null;
  status: MatchStatusRedux;
  error: string | null;
}

const initialState: MatchState = {
  currentMatch: null,
  status: MATCH_STATUS_REDUX.IDLE,
  error: null,
};

const matchSlice = createSlice({
  name: "match",
  initialState,
  reducers: {
    setCurrentMatch: (state, action: PayloadAction<MatchDetails | null>) => {
      state.currentMatch = action.payload;
      state.status = MATCH_STATUS_REDUX.SUCCESS;
      state.error = null;
    },
    setMatchStatus: (state, action: PayloadAction<MatchStatusRedux>) => {
      state.status = action.payload;
    },
    setMatchError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.status = MATCH_STATUS_REDUX.ERROR;
    },
    clearCurrentMatch: (state) => {
      state.currentMatch = null;
      state.status = MATCH_STATUS_REDUX.IDLE;
      state.error = null;
    },
    resetMatchState: () => initialState,
  },
});

export const {
  setCurrentMatch,
  setMatchStatus,
  setMatchError,
  clearCurrentMatch,
  resetMatchState,
} = matchSlice.actions;

export const getMatchState = (state: RootState) => state.match;
export const getCurrentMatch = (state: RootState) => state.match.currentMatch;
export const getMatchStatus = (state: RootState) => state.match.status;
export const getMatchError = (state: RootState) => state.match.error;

export default matchSlice.reducer;
