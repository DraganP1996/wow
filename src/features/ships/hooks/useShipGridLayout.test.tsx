import { render } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";

import { useShipGridLayout } from "./useShipGridLayout";
import { useShipsData } from "./useShipsData";
import { useShipTypeData } from "./useShipTypesData";

// Mock hooks that this hook depends on
vi.mock("./useShipsData", () => ({
  useShipsData: vi.fn(),
}));

vi.mock("./useShipTypesData", () => ({
  useShipTypeData: vi.fn(),
}));

const mockedUseShipsData = useShipsData as unknown as Mock;
const mockedUseShipTypeData = useShipTypeData as unknown as Mock;

let latestResult: ReturnType<typeof useShipGridLayout> | null = null;

const TestComponent = () => {
  // eslint-disable-next-line react-hooks/globals
  latestResult = useShipGridLayout();
  return null;
};

describe("useShipGridLayout", () => {
  beforeEach(() => {
    latestResult = null;
    mockedUseShipsData.mockReset();
    mockedUseShipTypeData.mockReset();
  });

  it("returns empty arrays when ships or shipTypes are missing", () => {
    mockedUseShipsData.mockReturnValue({
      ships: undefined,
      isLoading: false,
    });

    mockedUseShipTypeData.mockReturnValue({
      shipTypes: undefined,
      isLoading: false,
    });

    render(<TestComponent />);

    expect(latestResult).not.toBeNull();
    expect(latestResult!.nodes).toEqual([]);
    expect(latestResult!.levels).toEqual([]);
    expect(latestResult!.columnHeaders).toEqual([]);
    expect(latestResult!.isLoading).toBe(false);
  });

  it("builds levels, columnHeaders and nodes correctly", () => {
    const ships = {
      ids: ["ship1", "ship2", "ship3"],
      entities: {
        ship1: {
          level: 2,
          tags: ["typeA"],
        },
        ship2: {
          level: 1,
          tags: ["uiPremium"],
        },
        ship3: {
          level: 3,
          tags: ["typeB"],
        },
      },
    };

    const shipTypes = {
      ids: ["typeA", "typeB"],
      entities: {
        typeA: { sort_order: 1 },
        typeB: { sort_order: 2 },
      },
    };

    mockedUseShipsData.mockReturnValue({
      ships,
      isLoading: false,
    });

    mockedUseShipTypeData.mockReturnValue({
      shipTypes,
      isLoading: false,
    });

    render(<TestComponent />);

    expect(latestResult).not.toBeNull();
    const { nodes, columnHeaders, isLoading } = latestResult!;

    expect(columnHeaders).toEqual(["typeA", "typeB"]);

    expect(nodes).toHaveLength(2);

    const nodeIds = nodes.map((n) => n.id);
    expect(nodeIds).toEqual(expect.arrayContaining(["ship1", "ship3"]));

    const nodeShip1 = nodes.find((n) => n.id === "ship1")!;
    const nodeShip3 = nodes.find((n) => n.id === "ship3")!;

    expect(nodeShip1.row).toBe(2 - 1);
    expect(nodeShip3.row).toBe(3 - 1);

    expect(nodeShip1.col).toBe(0);
    expect(nodeShip3.col).toBe(1);

    expect(isLoading).toBe(false);
  });

  it("sets isLoading true when any of the underlying hooks is loading", () => {
    mockedUseShipsData.mockReturnValue({
      ships: undefined,
      isLoading: true,
    });

    mockedUseShipTypeData.mockReturnValue({
      shipTypes: undefined,
      isLoading: false,
    });

    render(<TestComponent />);

    expect(latestResult).not.toBeNull();
    expect(latestResult!.isLoading).toBe(true);
  });
});
