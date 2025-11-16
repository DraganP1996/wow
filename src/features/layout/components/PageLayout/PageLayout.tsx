import { Outlet, useLocation } from "react-router-dom";
import type { ReactNode } from "react";

import { Navigation } from "../Navigation";
import styles from "./PageLayout.module.css";
import { NationsSidebar } from "../NationsSidebar";
import { ProfileSidebar } from "../ProfileSidebar";

export const PageLayout = () => {
  const location = useLocation();
  const path = location.pathname;

  let sidebar: ReactNode = null;

  if (path.startsWith("/tech-tree")) {
    sidebar = <NationsSidebar />;
  } else if (path.startsWith("/profile")) {
    sidebar = <ProfileSidebar />;
  } else {
    sidebar = <div></div>;
  }

  return (
    <main>
      <div className={styles.headerContainer}>
        <div className={styles.navigationWrapper}>
          <Navigation />
        </div>
      </div>
      <div className={styles.contentContainer}>
        <div className={styles.sidenavContainer}> {sidebar} </div>
        <div className={styles.pageContent}>
          <Outlet />
        </div>
      </div>
    </main>
  );
};
