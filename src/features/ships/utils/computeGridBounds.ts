import type { ShipNodeType } from "../types";

type GridBounds = {
  minRow: number;
  bodyRowCount: number;
  columnCount: number;
};

export const computeGridBounds = (nodes: ShipNodeType[], columnHeaders: string[]): GridBounds => {
  if (!nodes.length) {
    const columnCount = Math.max(columnHeaders.length, 1);
    return { minRow: 0, bodyRowCount: 0, columnCount };
  }

  let minRow = nodes[0].row;
  let maxRow = nodes[0].row;
  let maxColFromNodes = nodes[0].col;

  for (const node of nodes) {
    if (node.row < minRow) minRow = node.row;
    if (node.row > maxRow) maxRow = node.row;
    if (node.col > maxColFromNodes) maxColFromNodes = node.col;
  }

  const bodyRowCount = maxRow - minRow + 1;
  const maxHeaderColIndex = columnHeaders.length ? columnHeaders.length - 1 : 0;
  const maxCol = Math.max(maxColFromNodes, maxHeaderColIndex);
  const columnCount = maxCol + 1;

  return { minRow, bodyRowCount, columnCount };
};
