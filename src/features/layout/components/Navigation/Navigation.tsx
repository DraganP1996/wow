import { NavLink } from "react-router-dom";
import styles from "./Navigation.module.css";

export const Navigation = () => {
  return (
    <nav className={styles.navigationContainer}>
      <NavLink
        className={({ isActive }) =>
          isActive ? styles.activeNavigationItem : styles.navigationItem
        }
        to="/port"
      >
        PORT
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? styles.activeNavigationItem : styles.navigationItem
        }
        to="/equipment"
      >
        EQUIPMENT
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? styles.activeNavigationItem : styles.navigationItem
        }
        to="/tech-tree"
      >
        TECH TREE
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? styles.activeNavigationItem : styles.navigationItem
        }
        to="/profile"
      >
        PROFILE
      </NavLink>
    </nav>
  );
};
