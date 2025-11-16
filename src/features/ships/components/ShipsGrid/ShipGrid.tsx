import type { FC } from "react";

import type { ShipNodeType } from "../../types";
import { ShipNode } from "./ShipNode";

import styles from "./ShipGrid.module.css";
import { ShipGridHeader } from "./ShipGridHeader";
import { useSelectedShip } from "../../providers/SelectedShipProvier";
import { ShipDialog } from "../ShipDialog";
import { useShipsData } from "../../hooks";

type ShipGridProps = {
  nodes: ShipNodeType[];
};

export const ShipGrid: FC<ShipGridProps> = ({ nodes }) => {
  const { ships } = useShipsData();
  const { selectedShipId, closeDialog, handleShipClick } = useSelectedShip();

  return (
    <div className={styles.grid}>
      <ShipGridHeader />
      {nodes.map((node) => (
        <ShipNode
          key={node.id}
          node={node}
          style={{
            gridColumn: node.col + 1,
            gridRow: node.row + 1,
          }}
          onClick={() => handleShipClick(node.id)}
        />
      ))}
      {!!selectedShipId && !!ships?.entities[selectedShipId] && (
        <ShipDialog ship={ships.entities[selectedShipId]} onClose={closeDialog} />
      )}
    </div>
  );
};
