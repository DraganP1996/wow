import { useMemo } from "react";

import { useShipsData } from "./useShipsData";
import { useShipTypeData } from "./useShipTypesData";
import type { ShipNodeType } from "../types";

export const useShipGridLayout = () => {
  const { ships, isLoading: shipsLoading } = useShipsData();
  const { shipTypes, isLoading: typesLoading } = useShipTypeData();

  const { nodes, levels, columnHeaders } = useMemo(() => {
    if (!ships || !ships.ids.length || !shipTypes || !shipTypes.ids.length) {
      return {
        nodes: [],
        levels: [],
        columnHeaders: [] as string[],
      };
    }

    // All the possible levels
    const levelSet = new Set<number>(ships.ids.map((id) => ships.entities[id].level));
    const sortedLevels = Array.from(levelSet).sort((a, b) => a - b);

    // [Type => Grid column index / sort_order] mapping
    const typeIndex = new Map<string, number>();

    const columnHeaders: string[] = [];

    shipTypes.ids.map((id) => {
      const type = shipTypes.entities[id];

      typeIndex.set(id, type.sort_order - 1);
      columnHeaders[type.sort_order - 1] = id;
    });

    const filteredShips = ships.ids.filter(
      (id) =>
        !ships.entities[id].tags.includes("uiSpecial") &&
        !ships.entities[id].tags.includes("demoWithoutStats") &&
        !ships.entities[id].tags.includes("uiPremium") &&
        !ships.entities[id].tags.includes("catalogueHidden")
    );

    const nodes: ShipNodeType[] = filteredShips.map((id) => {
      const shipDetails = ships.entities[id];

      const col = typeIndex.get(shipDetails.tags[0]) ?? 0;
      const row = shipDetails.level - 1;

      return {
        col,
        row,
        ship: shipDetails,
        id,
      };
    });

    return {
      nodes,
      levels: sortedLevels,
      columnHeaders,
    };
  }, [ships, shipTypes]);

  return {
    nodes,
    levels,
    isLoading: shipsLoading || typesLoading,
    columnHeaders,
  };
};
