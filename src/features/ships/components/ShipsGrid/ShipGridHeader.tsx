import type { FC } from "react";

import { getLocalized } from "@/shared/utils";
import { useShipTypeData } from "../../hooks";
import { useAppSelector } from "@/shared/hooks";
import { selectLocale } from "@/features/profile/slice/selectors";
import styles from "./ShipGrid.module.css";
import { ImageWithBaseUrl } from "@/shared/components";

type ShipGridHeaderProps = {
  id: string;
};

export const ShipGridHeader: FC<ShipGridHeaderProps> = ({ id }) => {
  const { shipTypes } = useShipTypeData();
  const locale = useAppSelector(selectLocale);

  const matchingShipType = shipTypes?.entities[id];

  if (!matchingShipType) return;

  return (
    <div className={styles.gridHeader}>
      <ImageWithBaseUrl path={matchingShipType.icons.default} />
      {getLocalized(locale, matchingShipType.localization.mark)}
    </div>
  );
};
