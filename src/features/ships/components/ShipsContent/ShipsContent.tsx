import { useShipGridLayout } from "../../hooks/useShipGridLayout";
import { ShipGrid } from "../ShipsGrid";
import styles from "./ShipsContent.module.css";

export const ShipsContent = () => {
  const { nodes } = useShipGridLayout();

  return (
    <div className={styles.shipsContentContainer}>
      <ShipGrid nodes={nodes} />
    </div>
  );
};
