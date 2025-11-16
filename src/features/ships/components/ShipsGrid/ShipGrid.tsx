import type { FC } from "react";

import type { ShipNodeType } from "../../types";
import { ShipNode } from "./ShipNode";

import styles from "./ShipGrid.module.css";
import { ShipGridHeader } from "./ShipGridHeader";

type ShipGridProps = {
  nodes: ShipNodeType[];
};

export const ShipGrid: FC<ShipGridProps> = ({ nodes }) => {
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
        />
      ))}
    </div>
  );
};
