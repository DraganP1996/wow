import { NationList } from "../NationList";
import styles from "./ShipsContent.module.css";

export const ShipsContent = () => {
  return (
    <div className={styles.shipsContentContainer}>
      <NationList /> Ships Content{" "}
    </div>
  );
};
