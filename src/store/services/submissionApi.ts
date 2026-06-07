import { Api } from "./Api";

export interface RunCodeRequest {
  questionId: string;
  language: string;
  code: string;
}

export interface RunCodeResult {
  input: string;
  expected: string;
  actual: string;
  passed: boolean;
  stdout: string;
  stderr: string;
  error?: string;
  code?: number;
}

export interface RunCodeResponse {
  passed: boolean;
  results: RunCodeResult[];
}

export interface SubmitCodeRequest {
  questionId: string;
  language: string;
  code: string;
  matchId?: string;
}

export interface SubmissionDetails {
  id?: string;
  _id?: string;
  user: string;
  questionId: string;
  match: string | null;
  status: string;
  code: string;
  language: string;
  passedCount: number;
  totalCount: number;
  error: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SubmitCodeResult {
  visibility: string;
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
}

export interface SubmitCodeResponse {
  message: string;
  submission: SubmissionDetails;
  results: SubmitCodeResult[];
}

export const submissionApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    runCode: builder.mutation<RunCodeResponse, RunCodeRequest>({
      query: (body) => ({
        url: "submission/run",
        method: "POST",
        body,
      }),
    }),
    submitCode: builder.mutation<SubmitCodeResponse, SubmitCodeRequest>({
      query: (body) => ({
        url: "submission/submit",
        method: "POST",
        body,
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useRunCodeMutation,
  useSubmitCodeMutation,
} = submissionApi;
