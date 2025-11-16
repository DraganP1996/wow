import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ShipTypeFilter = string | "all";
export type NationFilter = string | "all";
export type LevelFilter = number | "all";

interface ShipsFiltersState {
  type: ShipTypeFilter;
  nation: NationFilter;
  level: LevelFilter;
}

const initialState: ShipsFiltersState = {
  type: "all",
  nation: "all",
  level: "all",
};

const shipsFiltersSlice = createSlice({
  name: "shipsFilters",
  initialState,
  reducers: {
    setType(state, action: PayloadAction<ShipTypeFilter>) {
      state.type = action.payload;
    },
    setNation(state, action: PayloadAction<NationFilter>) {
      state.nation = action.payload;
    },
    setLevel(state, action: PayloadAction<LevelFilter>) {
      state.level = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setType, setNation, setLevel, resetFilters } = shipsFiltersSlice.actions;

export default shipsFiltersSlice.reducer;
