import {
  createContext,
  useCallback,
  useContext,
  useState,
  type Dispatch,
  type FC,
  type ReactNode,
  type SetStateAction,
} from "react";

type SelectedShipProviderProps = {
  children: ReactNode;
};

type SelectedShipContextType = {
  selectedShipId: string | null;
  setSelectedShipId: Dispatch<SetStateAction<string | null>>;
  handleShipClick: (id: string) => void;
  closeDialog: () => void;
};

const SelectedShipContext = createContext<SelectedShipContextType>({
  selectedShipId: null,
  setSelectedShipId: () => {},
  handleShipClick: () => {},
  closeDialog: () => {},
});

export const SelectedShipProvider: FC<SelectedShipProviderProps> = ({ children }) => {
  const [selectedShipId, setSelectedShipId] = useState<string | null>(null);

  const handleShipClick = useCallback((id: string) => {
    setSelectedShipId(id);
  }, []);

  const closeDialog = useCallback(() => setSelectedShipId(null), []);

  return (
    <SelectedShipContext.Provider
      value={{
        selectedShipId,
        handleShipClick,
        setSelectedShipId,
        closeDialog,
      }}
    >
      {" "}
      {children}{" "}
    </SelectedShipContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSelectedShip = () => {
  const ctx = useContext(SelectedShipContext);

  if (!ctx) {
    throw new Error("useSelectedShip must be used inside a SelectedShipProvider");
  }

  return ctx;
};
