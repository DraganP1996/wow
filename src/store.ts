import { configureStore } from "@reduxjs/toolkit";
import { wowApi } from "./shared/api/wowApi";

import shipsFiltersReducer from "@/features/ships/slice/shipFiltersSlice";
import profileReducer from "@/features/profile/slice/profileSlice";

export const store = configureStore({
  reducer: {
    [wowApi.reducerPath]: wowApi.reducer,
    shipsFilters: shipsFiltersReducer,
    profile: profileReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(wowApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
