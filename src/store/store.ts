import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import roomReducer from "./slices/roomSlice";
import matchReducer from "./slices/matchSlice";
import { Api } from "./services/Api";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    room: roomReducer,
    match: matchReducer,
    [Api.reducerPath]: Api.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(Api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
