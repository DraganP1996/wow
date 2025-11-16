import type { FC } from "react";

import styles from "./VerticalNavigationItem.module.css";
import { ImageWithBaseUrl } from "../ImageWithBaseUrl";

interface VerticalNavigationItemProps {
  active?: boolean;
  icon?: string;
  iconAlt?: string;
  title: string;
  oClick: () => void;
}

export const VerticalNavigationItem: FC<VerticalNavigationItemProps> = ({
  active,
  icon,
  iconAlt,
  title,
  oClick,
}) => {
  return (
    <div className={`${styles.item} ${active ? styles.active : ""}`} onClick={oClick}>
      {icon && (
        <ImageWithBaseUrl path={icon} alt={iconAlt} style={{ width: "24px", height: "24px" }} />
      )}
      {title}
    </div>
  );
};
