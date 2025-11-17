import type { ShipNodeType } from "../types";
import { buildNodesByPosition, computeGridBounds } from "../utils";

describe("computeGridBounds", () => {
  it("returns defaults when there are no nodes", () => {
    const result = computeGridBounds([], []);
    expect(result).toEqual({
      minRow: 0,
      bodyRowCount: 0,
      columnCount: 1,
    });
  });

  it("computes rows and columns from nodes and headers", () => {
    const nodes: ShipNodeType[] = [
      { row: 2, col: 0 } as ShipNodeType,
      { row: 4, col: 3 } as ShipNodeType,
    ];

    const columnHeaders = ["Tier I", "Tier II", "Tier III"];

    const result = computeGridBounds(nodes, columnHeaders);

    expect(result.minRow).toBe(2);
    expect(result.bodyRowCount).toBe(3);
    expect(result.columnCount).toBe(4);
  });

  it("uses headers to extend columns if needed", () => {
    const nodes: ShipNodeType[] = [{ row: 1, col: 0 } as ShipNodeType];

    const columnHeaders = ["Tier I", "Tier II", "Tier III", "Tier IV"];

    const result = computeGridBounds(nodes, columnHeaders);

    expect(result.columnCount).toBe(4);
  });
});

describe("buildNodesByPosition", () => {
  it("maps nodes to grid positions with header offset", () => {
    const nodes: ShipNodeType[] = [
      { row: 2, col: 1 } as ShipNodeType,
      { row: 3, col: 2 } as ShipNodeType,
    ];

    const minRow = 2;
    const map = buildNodesByPosition(nodes, minRow);

    expect(map.get("1-1")).toBe(nodes[0]);
    expect(map.get("2-2")).toBe(nodes[1]);
  });
});
