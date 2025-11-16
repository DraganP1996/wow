import { ShipsHeader } from "./components";
import { useShipTypeData } from "./hooks";

export const ShipsPage = () => {
  const { shipTypes } = useShipTypeData();

  console.log("Check ship types data", shipTypes);

  return (
    <div>
      <ShipsHeader />
      Ships Page
    </div>
  );
};
