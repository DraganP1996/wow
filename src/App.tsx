import { useShipsGlobalStatus } from "@/features/ships/hooks";
import { Layout } from "@/features/layout";
import { AppInitializer } from "./AppInitializer";
import { AppRoutes } from "./routes";

function App() {
  const { isLoading, isError, errorMessage } = useShipsGlobalStatus();

  return (
    <Layout>
      <AppInitializer />
      {isLoading && <div style={{ padding: "2rem" }}>Loading...</div>}
      {!isLoading && isError && (
        <div style={{ padding: "2rem" }}>
          {errorMessage ?? "Failed to load World of Warships data. Please try again."}
        </div>
      )}
      {!isLoading && !isError && <AppRoutes />}
    </Layout>
  );
}

export default App;
