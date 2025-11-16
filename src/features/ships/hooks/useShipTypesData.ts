import { useGetShipTypesQuery } from "../api";

export const useShipTypeData = () => {
  const { data, isLoading, isError } = useGetShipTypesQuery();

  console.log("Check the shiptypes", data);

  return {
    shipTypes: data,
    isLoading,
    isError,
  };
};
