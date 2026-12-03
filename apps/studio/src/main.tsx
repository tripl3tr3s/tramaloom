import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { LangProvider } from "./i18n/i18n.tsx";
import { ErrorBoundary, Framed, missingFeatures, Unsupported } from "./ui/Fallbacks.tsx";
import { isFramed } from "./ui/framed.ts";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("#root missing");
const missing = missingFeatures();
createRoot(root).render(
  <StrictMode>
    {isFramed(window) ? (
      <Framed />
    ) : missing.length ? (
      <Unsupported missing={missing} />
    ) : (
      <ErrorBoundary>
        <LangProvider>
          <App />
        </LangProvider>
      </ErrorBoundary>
    )}
  </StrictMode>,
);
