import type { RootState } from "@/store";

export const selectFilteringNationId = (state: RootState) => state.shipsFilters.nationId;
