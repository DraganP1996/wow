import { useMemo } from "react";
import { useShipsData } from "./useShipsData";
import { useShipTypeData } from "./useShipTypesData";
import type { ShipNodeType } from "../types";

export const useShipGridLayout = () => {
  const { ships, isLoading: shipsLoading } = useShipsData();
  const { shipTypes, isLoading: typesLoading } = useShipTypeData();

  console.log("Initial ships before creation of nodes", ships);

  const { nodes, levels } = useMemo(() => {
    if (!ships || !ships.ids.length || !shipTypes || !shipTypes.ids.length) {
      return {
        nodes: [],
        levels: [],
      };
    }

    // All the possible levels
    const levelSet = new Set<number>(ships.ids.map((id) => ships.entities[id].level));
    const sortedLevels = Array.from(levelSet).sort((a, b) => a - b);

    // [Type => Grid column index / sort_order] mapping
    const typeIndex = new Map<string, number>();

    shipTypes.ids.map((id) => {
      const type = shipTypes.entities[id];

      typeIndex.set(id, type.sort_order);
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
      const row = shipDetails.level;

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
    };
  }, [ships, shipTypes]);

  return {
    nodes,
    levels,
    isLoading: shipsLoading || typesLoading,
  };
};
