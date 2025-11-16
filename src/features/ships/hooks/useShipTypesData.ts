import { useGetShipTypesQuery } from "../api";

export const useShipTypeData = () => {
  const { data, isLoading, isError } = useGetShipTypesQuery();

  return {
    shipTypes: data,
    isLoading,
    isError,
  };
};
