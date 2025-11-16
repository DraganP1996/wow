import { useGetNationsQuery } from "../api/shipsApi";

export const useNationsData = () => {
  const { data, isLoading, isError } = useGetNationsQuery();

  return {
    nationsByName: data?.byName || {},
    nationsById: data?.byId || {},
    isLoading,
    isError,
  };
};
