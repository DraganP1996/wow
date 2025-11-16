import type { RootState } from "@/store";

export const selectLocale = (state: RootState) => state.profile.locale;
