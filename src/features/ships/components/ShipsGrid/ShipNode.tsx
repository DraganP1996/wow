import type { FC } from "react";
import type { ShipNodeType } from "../../types";
import { getLocalized, toRoman } from "@/shared/utils";
import { useAppSelector } from "@/shared/hooks";
import { selectLocale } from "@/features/profile/slice/selectors";

import styles from "./ShipGrid.module.css";
import { ImageWithBaseUrl } from "@/shared/components";

type ShipNodeProps = {
  node: ShipNodeType;
} & React.ComponentPropsWithoutRef<"div">;

export const ShipNode: FC<ShipNodeProps> = ({ node, ...props }) => {
  const locale = useAppSelector(selectLocale);

  return (
    <div {...props}>
      <div className={styles.node}>
        <ImageWithBaseUrl
          path={node.ship.icons.default}
          style={{ width: "107px", height: "63px" }}
        />
        <label className={styles.nodeName}>
          {getLocalized(locale, node.ship.localization.shortmark)}
        </label>
        <label className={styles.level}>{toRoman(node.ship.level)}</label>
      </div>
    </div>
  );
};
