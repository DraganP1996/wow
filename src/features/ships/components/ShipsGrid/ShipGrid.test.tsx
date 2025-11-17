import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";

import { ShipGrid } from "./ShipGrid";

// ---- Mocks ----
vi.mock("react-window", () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Grid: (props: any) => (
    <div
      data-testid="grid"
      data-props={JSON.stringify({
        columnCount: props.columnCount,
        rowCount: props.rowCount,
        columnWidth: props.columnWidth,
        rowHeight: props.rowHeight,
      })}
    >
      GridMock
    </div>
  ),
}));

vi.mock("../../hooks", () => ({
  useShipsData: vi.fn(),
  useShipGrid: vi.fn(),
}));

vi.mock("../../providers/SelectedShipProvier", () => ({
  useSelectedShip: vi.fn(),
}));

vi.mock("../ShipDialog", () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ShipDialog: ({ ship }: { ship: any }) => <div data-testid="ship-dialog">{ship?.name}</div>,
}));

// ---- Imports AFTER mocks ----
import { useShipsData, useShipGrid } from "../../hooks";
import { useSelectedShip } from "../../providers/SelectedShipProvier";

const mockedUseShipsData = useShipsData as unknown as Mock;
const mockedUseShipGrid = useShipGrid as unknown as Mock;
const mockedUseSelectedShip = useSelectedShip as unknown as Mock;

describe("ShipGrid", () => {
  beforeEach(() => {
    mockedUseShipsData.mockReset();
    mockedUseShipGrid.mockReset();
    mockedUseSelectedShip.mockReset();
  });

  it("renders Grid with values from useShipGrid", () => {
    mockedUseShipsData.mockReturnValue({
      ships: {
        entities: {},
      },
    });

    mockedUseSelectedShip.mockReturnValue({
      selectedShipId: null,
      closeDialog: vi.fn(),
      handleShipClick: vi.fn(),
    });

    mockedUseShipGrid.mockReturnValue({
      bodyRef: vi.fn(),
      nodesByPosition: new Map(),
      columnCount: 5,
      rowCount: 10,
      cellWidth: 123,
      rowHeight: 45,
      gridWidth: 800,
      gridHeight: 600,
    });

    render(<ShipGrid nodes={[]} columnHeaders={["typeA", "typeB"]} />);

    const grid = screen.getByTestId("grid");
    expect(grid).toBeInTheDocument();

    const props = JSON.parse(grid.getAttribute("data-props") || "{}");
    expect(props.columnCount).toBe(5);
    expect(props.rowCount).toBe(10);
    expect(props.columnWidth).toBe(123);
    expect(props.rowHeight).toBe(45);
  });

  it("renders ShipDialog when a ship is selected", () => {
    mockedUseShipsData.mockReturnValue({
      ships: {
        entities: {
          ship1: { id: "ship1", name: "USS Test" },
        },
      },
    });

    mockedUseSelectedShip.mockReturnValue({
      selectedShipId: "ship1",
      closeDialog: vi.fn(),
      handleShipClick: vi.fn(),
    });

    mockedUseShipGrid.mockReturnValue({
      bodyRef: vi.fn(),
      nodesByPosition: new Map(),
      columnCount: 1,
      rowCount: 1,
      cellWidth: 100,
      rowHeight: 100,
      gridWidth: 400,
      gridHeight: 300,
    });

    render(<ShipGrid nodes={[]} columnHeaders={[]} />);

    const dialog = screen.getByTestId("ship-dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveTextContent("USS Test");
  });

  it("does not render ShipDialog when no ship is selected", () => {
    mockedUseShipsData.mockReturnValue({
      ships: {
        entities: {
          ship1: { id: "ship1", name: "USS Test" },
        },
      },
    });

    mockedUseSelectedShip.mockReturnValue({
      selectedShipId: null,
      closeDialog: vi.fn(),
      handleShipClick: vi.fn(),
    });

    mockedUseShipGrid.mockReturnValue({
      bodyRef: vi.fn(),
      nodesByPosition: new Map(),
      columnCount: 1,
      rowCount: 1,
      cellWidth: 100,
      rowHeight: 100,
      gridWidth: 400,
      gridHeight: 300,
    });

    render(<ShipGrid nodes={[]} columnHeaders={[]} />);

    expect(screen.queryByTestId("ship-dialog")).toBeNull();
  });
});
