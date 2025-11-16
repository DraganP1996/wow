import { createPortal } from "react-dom";

import type { Ship } from "@/features/ships/types";
import { getLocalized } from "@/shared/utils";
import { useAppSelector } from "@/shared/hooks";
import { selectLocale } from "@/features/profile/slice/selectors";

import styles from "./ShipDialog.module.css";
import { ImageWithBaseUrl } from "@/shared/components";

type ShipDialogProps = {
  ship: Ship;
  onClose: () => void;
};

export const ShipDialog = ({ ship, onClose }: ShipDialogProps) => {
  const locale = useAppSelector(selectLocale);

  return createPortal(
    <div className={styles.dialogOverlay} onClick={onClose} role="presentation">
      <div
        className={styles.dialogContent}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ship-dialog-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className={styles.dialogHeader}>
          <h2>{getLocalized(locale, ship.localization.mark)}</h2>
          <button type="button" onClick={onClose}>
            ✕
          </button>
        </header>

        <div className={styles.dialogBody}>
          <ImageWithBaseUrl path={ship.icons.medium} />

          <div>
            <div>Level: {ship.level}</div>
            <div>Nation: {ship.nation}</div>
            <div>Tags: {ship.tags.join(", ")}</div>
          </div>
          <p>{getLocalized(locale, ship.localization.description)}</p>
        </div>
      </div>
    </div>,
    document.body
  );
};
