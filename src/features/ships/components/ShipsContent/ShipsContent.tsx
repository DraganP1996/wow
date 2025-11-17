import { useShipGridLayout } from "../../hooks/useShipGridLayout";
import { SelectedShipProvider } from "../../providers";
import { ShipGrid } from "../ShipsGrid";
import styles from "./ShipsContent.module.css";

export const ShipsContent = () => {
  const { nodes, columnHeaders } = useShipGridLayout();

  return (
    <SelectedShipProvider>
      <div className={styles.shipsContentContainer}>
        <ShipGrid nodes={nodes} columnHeaders={columnHeaders} />
      </div>
    </SelectedShipProvider>
  );
};
