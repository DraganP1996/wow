import { useMemo } from "react";

import { getLocalized } from "@/shared/utils";
import { useNationsData } from "../../hooks";
import { useAppSelector } from "@/shared/hooks";
import { selectLocale } from "@/features/profile/slice/selectors";
import { ImageWithBaseUrl } from "@/shared/components";
import { selectFilteringNationId } from "../../slice/selectors";

import styles from "./NationLists.module.css";
import { setNation } from "../../slice/shipFiltersSlice";
import { useDispatch } from "react-redux";

export const NationList = () => {
  const dispatch = useDispatch();
  const { nations } = useNationsData();
  const locale = useAppSelector(selectLocale);
  const selectedNation = useAppSelector(selectFilteringNationId);

  console.log("Check the selected nation", selectedNation);

  const activeNation = useMemo(
    () => nations.find((nation) => nation.id === selectedNation),
    [nations, selectedNation]
  );

  const selectNation = (id: number) => {
    dispatch(setNation(id));
    console.log("Clicked on the nation", id);
  };

  return (
    <div className={styles.nationList}>
      {nations.map((nation) => (
        <div
          className={`${styles.nation} ${nation.id === activeNation?.id ? styles.active : ""}`}
          key={nation.id}
          onClick={() => selectNation(nation.id)}
        >
          <ImageWithBaseUrl
            path={nation.icons.tiny}
            alt=""
            style={{ width: "24px", height: "24px" }}
          />
          {getLocalized(locale, nation.localization.mark)}
        </div>
      ))}
    </div>
  );
};
