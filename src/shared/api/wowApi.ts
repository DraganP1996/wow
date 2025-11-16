import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const wowApi = createApi({
  reducerPath: "wowApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api-wows/api/encyclopedia/en/" }),
  tagTypes: ["Ship", "Nation", "Type"],
  endpoints: () => ({}),
});
