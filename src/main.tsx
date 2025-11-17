import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import "./styles/base.css";
import "./styles/theme.css";

import App from "./App.tsx";

import { store } from "./store.ts";
import { AppErrorBoundary } from "./AppErrorBoundary.tsx";

document.documentElement.setAttribute("data-theme", "wows");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <AppErrorBoundary>
          <App />
        </AppErrorBoundary>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
