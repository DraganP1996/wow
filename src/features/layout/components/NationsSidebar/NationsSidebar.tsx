import { useCallback, useMemo } from "react";

import { selectLocale } from "@/features/profile/slice/selectors";
import { useNationsData } from "@/features/ships/hooks";
import { selectFilteringNationId } from "@/features/ships/slice/selectors";
import { useAppDispatch, useAppSelector } from "@/shared/hooks";
import { setNation } from "@/features/ships/slice/shipFiltersSlice";
import { SidebarContainer, VerticalNavigationItem } from "@/shared/components";
import { getLocalized } from "@/shared/utils";

export const NationsSidebar = () => {
  const dispatch = useAppDispatch();
  const { nations } = useNationsData();
  const locale = useAppSelector(selectLocale);
  const selectedNation = useAppSelector(selectFilteringNationId);

  console.log("Check the nations", nations);

  const activeNation = useMemo(
    () => nations.find((nation) => nation.id === selectedNation),
    [nations, selectedNation]
  );

  const selectNation = useCallback(
    (id: number) => {
      dispatch(setNation(id));
      console.log("Clicked on the nation", id);
    },
    [dispatch]
  );

  return (
    <SidebarContainer>
      {nations.map((nation) => (
        <VerticalNavigationItem
          key={nation.id}
          active={nation.id === activeNation?.id}
          icon={nation.icons.tiny}
          iconAlt="Selected nation flag"
          title={getLocalized(locale, nation.localization.mark)}
          oClick={() => selectNation(nation.id)}
        />
      ))}
    </SidebarContainer>
  );
};
