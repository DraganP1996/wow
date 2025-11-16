export interface Ship {
  name: string;
  level: number;
  nation: string;
  icons: Record<string, string>;
  tags: string[];
  localization: Record<
    string,
    {
      shortmark: Record<string, string>;
      description: Record<string, string>;
      mark: Record<string, string>;
    }
  >;
}

export interface ShipType {
  name: string;
  icons: Record<string, string>;
  color: number;
  tags: string[];
  localization: {
    shortmark: Record<string, string>;
    mark: Record<string, string>;
  };
  sort_order: number;
}

export interface Nation {
  id: number;
  name: string;
  icons: Record<string, string>;
  color: number;
  tags: string[];
  localization: {
    mark: Record<string, string>;
  };
}

export interface ShipNodeType {
  id: string;
  ship: Ship;
  col: number; // sort order of the ship type of that specific ship
  row: number; // ship level
}
