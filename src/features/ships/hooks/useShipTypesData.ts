import { useGetShipTypesQuery } from "../api";

export const useShipTypeData = () => {
  const { data, isLoading, isError } = useGetShipTypesQuery();
  const sortedShipTypes = data?.ids.map((id) => data.entities[id]).filter(Boolean);

  return {
    shipTypes: sortedShipTypes,
    isLoading,
    isError,
  };
};
