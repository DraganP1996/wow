import { useEffect } from "react";

import { useAppDispatch } from "@/shared/hooks";
import { shipsApi } from "@/features/ships/api/shipsApi";

export const AppInitializer = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(shipsApi.endpoints.getShips.initiate());
    dispatch(shipsApi.endpoints.getShipTypes.initiate());
    dispatch(shipsApi.endpoints.getNations.initiate());
  }, [dispatch]);

  return null;
};
