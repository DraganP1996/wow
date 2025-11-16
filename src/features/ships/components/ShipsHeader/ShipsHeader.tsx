import { Navigation } from "@/features/layout";

import styles from "./ShipsHeader.module.css";

export const ShipsHeader = () => {
  return (
    <div className={styles.shipHeaderContainer}>
      <div className={styles.navigationWrapper}>
        <Navigation />
      </div>
    </div>
  );
};
