import { getLocalized } from "@/shared/utils";
import { useShipTypeData } from "../../hooks";
import { useAppSelector } from "@/shared/hooks";
import { selectLocale } from "@/features/profile/slice/selectors";

import styles from "./ShipGrid.module.css";
import { ImageWithBaseUrl } from "@/shared/components";

export const ShipGridHeader = () => {
  const { shipTypes } = useShipTypeData();
  const locale = useAppSelector(selectLocale);

  return shipTypes?.ids.map((id) => (
    <div
      key={id}
      style={{
        gridColumn: shipTypes.entities[id].sort_order + 1,
        gridRow: 1,
      }}
      className={styles.header}
    >
      <ImageWithBaseUrl path={shipTypes.entities[id].icons.default} />
      {getLocalized(locale, shipTypes.entities[id].localization.mark)}
    </div>
  ));
};
