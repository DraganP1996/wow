import type { RootState } from "@/store";
import { shipsApi } from "../api/shipsApi";
import { getErrorMessage } from "@/shared/utils";
import { useAppSelector } from "@/shared/hooks";

export const useShipsGlobalStatus = () => {
  const shipsQuery = useAppSelector((state: RootState) =>
    shipsApi.endpoints.getShips.select()(state)
  );
  const typesQuery = useAppSelector((state: RootState) =>
    shipsApi.endpoints.getShipTypes.select()(state)
  );
  const nationsQuery = useAppSelector((state: RootState) =>
    shipsApi.endpoints.getNations.select()(state)
  );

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
