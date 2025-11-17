import { type FC } from "react";
import { Grid } from "react-window";

import type { ShipNodeType } from "../../types";

import styles from "./ShipGrid.module.css";
import { useSelectedShip } from "../../providers/SelectedShipProvier";
import { ShipDialog } from "../ShipDialog";
import { useShipsData, useShipGrid } from "../../hooks";
import { GridCell } from "./GridCell";

type ShipGridProps = {
  nodes: ShipNodeType[];
  columnHeaders: string[];
};

export const ShipGrid: FC<ShipGridProps> = ({ nodes, columnHeaders }) => {
  const { ships } = useShipsData();
  const { selectedShipId, closeDialog, handleShipClick } = useSelectedShip();

  const {
    bodyRef,
    nodesByPosition,
    columnCount,
    rowCount,
    cellWidth,
    rowHeight,
    gridWidth,
    gridHeight,
  } = useShipGrid({ nodes, columnHeaders });

  const selectedShip = selectedShipId ? ships?.entities[selectedShipId] : undefined;

  return (
    <div className={styles.gridWrapper}>
      <div ref={bodyRef} className={styles.gridBody}>
        <Grid
          cellComponent={GridCell}
          cellProps={{
            nodesByPosition,
            onShipClick: handleShipClick,
            columnHeaders,
          }}
          columnCount={columnCount}
          columnWidth={cellWidth}
          rowCount={rowCount}
          rowHeight={rowHeight}
          style={{
            width: gridWidth,
            height: gridHeight,
          }}
          defaultHeight={gridHeight}
          defaultWidth={gridWidth}
          overscanCount={2}
        />
      </div>

      {!!selectedShip && <ShipDialog ship={selectedShip} onClose={closeDialog} />}
    </div>
  );
};
