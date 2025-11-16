import { useAppSelector } from "@/shared/hooks";
import { useGetShipsQuery } from "../api/shipsApi";
import { selectFilteringNationId } from "../slice/selectors";
import { useNationsData } from "./useNationsData";

export const useShipsData = () => {
  const { data, isLoading, isError } = useGetShipsQuery();
  const selectedNationId = useAppSelector(selectFilteringNationId);
  const { nationsById, isLoading: nationsLoading } = useNationsData();

  console.log("Check the selectednationId", selectedNationId);

  const combinedLoading = isLoading || nationsLoading;
  const hasNations = nationsById && Object.keys(nationsById).length > 0;

  if (!hasNations || !data) {
    return {
      isLoading: combinedLoading,
      isError,
      ships: data,
    };
  }
  const nation = nationsById[selectedNationId];

  if (!nation) {
    return {
      isLoading: combinedLoading,
      isError,
      ships: data,
    };
  }

  const filteredShipsByNation = data.ids.filter((id) => data.entities[id].nation === nation.name);

  return {
    isLoading: combinedLoading,
    isError,
    ships: {
      ids: filteredShipsByNation,
      entities: data.entities,
    },
  };
};
