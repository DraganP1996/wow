import type { NormalizedCollection, WowResponse } from "@/shared/types";
import { wowApi } from "@/shared/api/wowApi";
import { normalize } from "@/shared/utils";
import type { Nation, Ship, ShipType } from "../types";

export const shipsApi = wowApi.injectEndpoints({
  endpoints: (build) => ({
    getShips: build.query<NormalizedCollection<Ship>, void>({
      query: () => "vehicles/",
      transformResponse: (raw: WowResponse<Record<string, Ship>>) => {
        if (raw.status !== "ok" || !raw.data) {
          throw new Error(raw.error || "Failed to fetch ships");
        }

        return normalize(raw.data);
      },
      keepUnusedDataFor: 60 * 5,
    }),
    getNations: build.query<{ byName: Record<string, Nation>; byId: Record<number, Nation> }, void>(
      {
        query: () => "nations/",
        transformResponse: (raw: WowResponse<Nation[]>) => {
          if (raw.status !== "ok" || !raw.data) {
            throw new Error(raw.error || "Failed to fetch ships");
          }

          const byName: Record<string, Nation> = {};
          const byId: Record<number, Nation> = {};

          for (const nation of raw.data) {
            if (nation.tags.includes("hidden")) {
              continue;
            }

            byName[nation.name] = nation;
            byId[nation.id] = nation;
          }

          return { byName, byId };
        },
        keepUnusedDataFor: 60 * 5,
      }
    ),
    getShipTypes: build.query<NormalizedCollection<ShipType>, void>({
      query: () => "vehicle_types_common/",
      transformResponse: (raw: WowResponse<Record<string, ShipType>>) => {
        if (raw.status !== "ok" || !raw.data) {
          throw new Error(raw.error || "Failed to fetch ships");
        }

        const entities = raw.data;

        const ids = Object.keys(entities).sort((key1, key2) => {
          if (entities[key1].sort_order > entities[key2].sort_order) {
            return 1;
          }
          if (entities[key1].sort_order < entities[key2].sort_order) {
            return -1;
          }

          return 0;
        });

        return { ids, entities };
      },
      keepUnusedDataFor: 60 * 5,
    }),
  }),
  overrideExisting: false,
});

export const { useGetShipsQuery, useGetNationsQuery, useGetShipTypesQuery } = shipsApi;
