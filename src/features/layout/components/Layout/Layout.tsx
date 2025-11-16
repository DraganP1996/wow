import { useShipsGlobalStatus } from "@/features/ships/hooks";
import { AppRoutes } from "@/routes";

export const Layout = () => {
  const { isLoading, isError, errorMessage } = useShipsGlobalStatus();

  return (
    <div className="app-shell">
      {isLoading && <div style={{ padding: "2rem" }}>Loading...</div>}
      {!isLoading && isError && (
        <div style={{ padding: "2rem" }}>
          {errorMessage ?? "Failed to load World of Warships data. Please try again."}
        </div>
      )}
      {!isLoading && !isError && <AppRoutes />}
    </div>
  );
};
