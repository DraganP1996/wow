import { useMemo, type RefCallback } from "react";
import { CELL_HEIGHT, MIN_CELL_WIDTH } from "../const";
import type { ShipNodeType } from "../types";
import { useContainerSize } from "@/shared/hooks";
import { buildNodesByPosition, computeGridBounds } from "../utils";

type UseGridLayoutArgs = {
  nodes: ShipNodeType[];
  columnHeaders: string[];
  minCellWidth?: number;
  defaultGridHeight?: number;
};

type UseShipGridResult = {
  bodyRef: RefCallback<HTMLDivElement>;
  nodesByPosition: Map<string, ShipNodeType>;
  columnCount: number;
  rowCount: number;
  cellWidth: number;
  rowHeight: number;
  gridWidth: number;
  gridHeight: number;
  gridKey: string;
};

export const useShipGrid = ({
  nodes,
  columnHeaders,
  minCellWidth = MIN_CELL_WIDTH,
  defaultGridHeight = 600,
}: UseGridLayoutArgs): UseShipGridResult => {
  const { ref: bodyRef, size } = useContainerSize<HTMLDivElement>();
  const { width: containerWidth, height: containerHeight } = size;

  const { minRow, bodyRowCount, columnCount } = useMemo(
    () => computeGridBounds(nodes, columnHeaders),
    [nodes, columnHeaders]
  );

  const rowCount = bodyRowCount + 1;

  const nodesByPosition = useMemo(() => buildNodesByPosition(nodes, minRow), [nodes, minRow]);

  const cellWidth =
    columnCount > 0 && containerWidth > 0
      ? Math.max(containerWidth / columnCount, minCellWidth)
      : minCellWidth;

  const gridWidth = containerWidth > 0 ? containerWidth : columnCount * cellWidth;
  const gridHeight = containerHeight || defaultGridHeight;

  const rowHeight = CELL_HEIGHT;

  const gridKey = [columnCount, rowCount, Math.round(gridWidth), Math.round(gridHeight)].join("-");

  return {
    bodyRef,
    nodesByPosition,
    columnCount,
    rowCount,
    cellWidth,
    rowHeight,
    gridWidth,
    gridHeight,
    gridKey,
  };
};
