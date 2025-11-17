import type { CellComponentProps } from "react-window";
import type { ShipNodeType } from "../../types";
import { ShipNode } from "./ShipNode";

import styles from "./ShipGrid.module.css";
import { ShipGridHeader } from "./ShipGridHeader";

type CellExtraProps = {
  nodesByPosition: Map<string, ShipNodeType>;
  onShipClick: (id: string) => void;
  columnHeaders: string[];
};

export const GridCell = ({
  rowIndex,
  columnIndex,
  style,
  nodesByPosition,
  columnHeaders,
  onShipClick,
}: CellComponentProps<CellExtraProps>) => {
  if (rowIndex === 0) {
    return (
      <div style={style}>
        <ShipGridHeader id={columnHeaders[columnIndex]} />
      </div>
    );
  }

  const key = `${rowIndex}-${columnIndex}`;
  const node = nodesByPosition.get(key);

  if (!node) {
    return <div style={style} />;
  }

  return (
    <div style={style} className={styles.gridCellInner}>
      <ShipNode node={node} onClick={() => onShipClick(node.id)} />
    </div>
  );
};
