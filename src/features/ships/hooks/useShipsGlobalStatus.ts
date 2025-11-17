import type { RootState } from "@/store";
import { shipsApi } from "../api/shipsApi";
import { getErrorMessage } from "@/shared/utils";
import { useAppSelector } from "@/shared/hooks";

const selectShipsQuery = shipsApi.endpoints.getShips.select();
const selectShipTypesQuery = shipsApi.endpoints.getShipTypes.select();
const selectNationsQuery = shipsApi.endpoints.getNations.select();

export const useShipsGlobalStatus = () => {
  const shipsQuery = useAppSelector((state: RootState) => selectShipsQuery(state));
  const typesQuery = useAppSelector((state: RootState) => selectShipTypesQuery(state));
  const nationsQuery = useAppSelector((state: RootState) => selectNationsQuery(state));

  const isLoading = shipsQuery?.isLoading || typesQuery?.isLoading || nationsQuery?.isLoading;

  const isError = shipsQuery?.isError || typesQuery?.isError || nationsQuery?.isError;

  const rawError = shipsQuery?.error || typesQuery?.error || nationsQuery?.error || undefined;

  const errorMessage = isError ? getErrorMessage(rawError) : null;

  return {
    isLoading,
    isError,
    errorMessage,
  };
};
