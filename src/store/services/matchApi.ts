import { Api } from "./Api";

export interface MatchQuestionBoilerPlate {
  language: string;
  code: string;
  runnerCode?: string;
  description?: string;
}

export interface MatchQuestion {
  id: string;
  name: string;
  description: string;
  difficulty: string;
  category?: string[];
  constraints?: string[];
  examples?: Array<{ input: string; output: string }>;
  testCases?: Array<{ input: string; output: string; visibility: string }>;
  boilerPlate: MatchQuestionBoilerPlate[];
}

export interface MatchDetails {
  id: string;
  status: string;
  players: string[];
  questions: MatchQuestion[];
  startedAt: string;
  expiresAt?: string;
  winner?: string;
  resultType?: string;
}

export interface MatchResponse {
  message: string;
  match: MatchDetails;
}

export interface ForfeitResponse {
  message: string;
  matchEnded: boolean;
  winner?: string;
  match: MatchDetails;
}

export const matchApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    initiateMatchmaking: builder.mutation<MatchResponse, { roomId: string }>({
      query: (body) => ({
        url: "match/initiate",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Match", "Room"],
    }),
    getMatchDetails: builder.query<MatchResponse, string>({
      query: (matchId) => `match/${matchId}`,
      providesTags: ["Match"],
    }),
    forfeitMatch: builder.mutation<ForfeitResponse, string>({
      query: (matchId) => ({
        url: `match/${matchId}/forfeit`,
        method: "POST",
      }),
      invalidatesTags: ["Match"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useInitiateMatchmakingMutation,
  useGetMatchDetailsQuery,
  useForfeitMatchMutation,
} = matchApi;
