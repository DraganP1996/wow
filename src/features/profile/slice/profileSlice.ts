import type { Locale } from "@/shared/types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface ProfileState {
  locale: Locale;
}

const initialState: ProfileState = {
  locale: "en",
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setLocale(state, action: PayloadAction<Locale>) {
      state.locale = action.payload;
    },
  },
});

export const { setLocale } = profileSlice.actions;
export default profileSlice.reducer;
