import type { ShipNodeType } from "../types";

export const buildNodesByPosition = (nodes: ShipNodeType[], minRow: number) => {
  const map = new Map<string, ShipNodeType>();

  for (const node of nodes) {
    const gridRowIndex = node.row - minRow + 1;
    const gridColIndex = node.col;
    map.set(`${gridRowIndex}-${gridColIndex}`, node);
  }

  return map;
};
