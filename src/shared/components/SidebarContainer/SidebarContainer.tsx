import type { FC, ReactNode } from "react";

import styles from "./SidebarContainer.module.css";

interface SidebarContainerProps {
  children: ReactNode;
}

export const SidebarContainer: FC<SidebarContainerProps> = ({ children }) => {
  return <div className={styles.container}> {children} </div>;
};
