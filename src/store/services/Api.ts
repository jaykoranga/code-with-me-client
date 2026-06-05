import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";



export const API_REDUCER_PATH = "api" as const;

export const Api = createApi({
  reducerPath: API_REDUCER_PATH,
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_API_BASE_URL}/${import.meta.env.VITE_API_VERSION}`,
    
    credentials:"include"
  }),
  tagTypes: ["Auth", "User", "Match","Room"],
  endpoints: () => ({}),
});
