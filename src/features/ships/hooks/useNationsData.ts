import { useGetNationsQuery } from "../api/shipsApi";

export const useNationsData = () => {
  const { data, isLoading, isError } = useGetNationsQuery();

  return {
    nations: data || [],
    isLoading,
    isError,
  };
};
