import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type { WowResponse } from "../types";

export const wowApi = createApi({
  reducerPath: "wowApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api-wows/api/encyclopedia/en/" }),
  tagTypes: ["Ship", "Nation", "Type", "MediaType"],
  endpoints: (build) => ({
    getMediaPath: build.query<string, void>({
      query: () => "media_path/",
      transformResponse: (raw: WowResponse<string>) => {
        if (raw.status !== "ok" || !raw.data) {
          throw new Error(raw.error || "Failed to fetch media path");
        }
        return raw.data;
      },
      keepUnusedDataFor: 60 * 60 * 24,
    }),
  }),
});

export const { useGetMediaPathQuery } = wowApi;
