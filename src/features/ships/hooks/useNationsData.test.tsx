import React from "react";
import { render } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";

import { useNationsData } from "./useNationsData";
import { useGetNationsQuery } from "../api/shipsApi";

// Mock the RTK Query hook
vi.mock("../api/shipsApi", () => ({
  useGetNationsQuery: vi.fn(),
}));

const mockedUseGetNationsQuery = useGetNationsQuery as unknown as Mock;

let latestHookResult: ReturnType<typeof useNationsData> | null = null;

const TestComponent = () => {
  // eslint-disable-next-line react-hooks/globals
  latestHookResult = useNationsData();
  return null;
};

describe("useNationsData", () => {
  beforeEach(() => {
    latestHookResult = null;
    mockedUseGetNationsQuery.mockReset();
  });

  it("returns empty maps when there is no data", () => {
    mockedUseGetNationsQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: false,
    });

    render(<TestComponent />);

    expect(latestHookResult).not.toBeNull();
    expect(latestHookResult!.nationsByName).toEqual({});
    expect(latestHookResult!.nationsById).toEqual({});
    expect(latestHookResult!.isLoading).toBe(false);
    expect(latestHookResult!.isError).toBe(false);
  });

  it("maps data.byName and data.byId correctly", () => {
    const data = {
      byName: {
        usa: { id: 1, name: "USA" },
        japan: { id: 2, name: "Japan" },
      },
      byId: {
        1: { id: 1, name: "USA" },
        2: { id: 2, name: "Japan" },
      },
    };

    mockedUseGetNationsQuery.mockReturnValue({
      data,
      isLoading: false,
      isError: false,
    });

    render(<TestComponent />);

    expect(latestHookResult).not.toBeNull();
    expect(latestHookResult!.nationsByName).toBe(data.byName);
    expect(latestHookResult!.nationsById).toBe(data.byId);
    expect(latestHookResult!.isLoading).toBe(false);
    expect(latestHookResult!.isError).toBe(false);
  });

  it("forwards loading and error flags", () => {
    mockedUseGetNationsQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: true,
    });

    render(<TestComponent />);

    expect(latestHookResult).not.toBeNull();
    expect(latestHookResult!.isLoading).toBe(true);
    expect(latestHookResult!.isError).toBe(true);
  });
});
