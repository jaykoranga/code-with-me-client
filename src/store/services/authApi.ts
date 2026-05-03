import { Api } from "./Api";
import { API_PATHS, AUTH_ENDPOINTS } from "../../constants/api";

export interface AuthUser {
  id: string;
  email: string;
  userName:string;
  about: string
  profilePicture:string
  totalMatchesPlayed: number
  wins:number
  losses: number
}

export interface AuthPayload {

  user: AuthUser;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  
  password: string;
}

const authPath = API_PATHS.USER;

export const authApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthPayload, LoginRequest>({
      query: (body) => ({
        url: `${authPath}/${AUTH_ENDPOINTS.LOGIN}`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    register: builder.mutation<AuthPayload, RegisterRequest>({
      query: (body) => ({
        url: `${authPath}/${AUTH_ENDPOINTS.REGISTER}`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: `${authPath}/${AUTH_ENDPOINTS.LOGOUT}`,
        method: "POST",
      }),
      invalidatesTags: ["Auth", "User"],
    }),
    getMe: builder.query<AuthPayload, void>({
      query: () => `${authPath}/${AUTH_ENDPOINTS.ME}`,
      providesTags: ["Auth"],
    }),
    refreshToken: builder.mutation<AuthPayload, void>({
      query: () => ({
        url: `${authPath}/${AUTH_ENDPOINTS.REFRESH}`,
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetMeQuery,
  useRefreshTokenMutation,
} = authApi;
