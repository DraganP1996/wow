import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type LevelFilter = number | "all";

interface ShipsFiltersState {
  nationId: number;
  level: LevelFilter;
}

const initialState: ShipsFiltersState = {
  nationId: 0,
  level: "all",
};

const shipsFiltersSlice = createSlice({
  name: "shipsFilters",
  initialState,
  reducers: {
    setNation(state, action: PayloadAction<number>) {
      state.nationId = action.payload;
    },
    setLevel(state, action: PayloadAction<LevelFilter>) {
      state.level = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setNation, setLevel, resetFilters } = shipsFiltersSlice.actions;

export default shipsFiltersSlice.reducer;
