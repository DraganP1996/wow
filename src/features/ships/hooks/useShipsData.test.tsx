import { render } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";

import { useShipsData } from "./useShipsData";
import { useGetShipsQuery } from "../api/shipsApi";
import { useNationsData } from "./useNationsData";
import { useAppSelector } from "@/shared/hooks";

// --- Mocks ---
vi.mock("../api/shipsApi", () => ({
  useGetShipsQuery: vi.fn(),
}));

vi.mock("./useNationsData", () => ({
  useNationsData: vi.fn(),
}));

vi.mock("@/shared/hooks", () => ({
  useAppSelector: vi.fn(),
}));

const mockedUseGetShipsQuery = useGetShipsQuery as unknown as Mock;
const mockedUseNationsData = useNationsData as unknown as Mock;
const mockedUseAppSelector = useAppSelector as unknown as Mock;

let latestResult: ReturnType<typeof useShipsData> | null = null;

const TestComponent = () => {
  // eslint-disable-next-line react-hooks/globals
  latestResult = useShipsData();
  return null;
};

describe("useShipsData", () => {
  beforeEach(() => {
    latestResult = null;
    mockedUseGetShipsQuery.mockReset();
    mockedUseNationsData.mockReset();
    mockedUseAppSelector.mockReset();
  });

  it("returns raw ships and loading state when there is no data or no nations", () => {
    const data = undefined;

    mockedUseGetShipsQuery.mockReturnValue({
      data,
      isLoading: true,
      isError: false,
    });

    mockedUseNationsData.mockReturnValue({
      nationsById: {},
      isLoading: false,
    });

    mockedUseAppSelector.mockReturnValue(null);

    render(<TestComponent />);

    expect(latestResult).not.toBeNull();
    const { isLoading, isError, ships } = latestResult!;

    expect(isLoading).toBe(true);
    expect(isError).toBe(false);
    expect(ships).toBeUndefined();
  });

  it("returns unfiltered ships when selected nation is not found", () => {
    const data = {
      ids: ["s1", "s2"],
      entities: {
        s1: { nation: "USA" },
        s2: { nation: "Japan" },
      },
    };

    mockedUseGetShipsQuery.mockReturnValue({
      data,
      isLoading: false,
      isError: false,
    });

    mockedUseNationsData.mockReturnValue({
      nationsById: {
        jpn: { id: "jpn", name: "Japan" },
      },
      isLoading: false,
    });

    mockedUseAppSelector.mockReturnValue("usa");

    render(<TestComponent />);

    expect(latestResult).not.toBeNull();
    const { isLoading, isError, ships } = latestResult!;

    expect(isLoading).toBe(false);
    expect(isError).toBe(false);

    expect(ships).toBe(data);
    expect(ships!.ids).toEqual(["s1", "s2"]);
  });

  it("filters ships by selected nation when nation exists", () => {
    const data = {
      ids: ["s1", "s2", "s3"],
      entities: {
        s1: { nation: "USA" },
        s2: { nation: "Japan" },
        s3: { nation: "USA" },
      },
    };

    mockedUseGetShipsQuery.mockReturnValue({
      data,
      isLoading: false,
      isError: false,
    });

    mockedUseNationsData.mockReturnValue({
      nationsById: {
        usa: { id: "usa", name: "USA" },
        jpn: { id: "jpn", name: "Japan" },
      },
      isLoading: false,
    });

    mockedUseAppSelector.mockReturnValue("usa");

    render(<TestComponent />);

    expect(latestResult).not.toBeNull();
    const { isLoading, isError, ships } = latestResult!;

    expect(isLoading).toBe(false);
    expect(isError).toBe(false);

    expect(ships!.ids).toEqual(["s1", "s3"]);
    expect(ships!.entities).toBe(data.entities);
  });

  it("combinedLoading is true if either ships or nations are loading", () => {
    const data = {
      ids: [],
      entities: {},
    };

    mockedUseGetShipsQuery.mockReturnValue({
      data,
      isLoading: true,
      isError: false,
    });

    mockedUseNationsData.mockReturnValue({
      nationsById: {},
      isLoading: false,
    });

    mockedUseAppSelector.mockReturnValue(null);

    render(<TestComponent />);

    expect(latestResult).not.toBeNull();
    expect(latestResult!.isLoading).toBe(true);
  });
});
