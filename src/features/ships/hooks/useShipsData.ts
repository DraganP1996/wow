import { useGetShipsQuery } from "../api/shipsApi";

export const useShipsData = () => {
  const { data, isLoading, isError } = useGetShipsQuery();

  return {
    isLoading,
    isError,
    ships: data,
  };
};
