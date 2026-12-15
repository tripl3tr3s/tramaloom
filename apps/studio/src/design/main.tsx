import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { StylePage } from "./StylePage.tsx";
import "../styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("#root missing");
createRoot(root).render(
  <StrictMode>
    <StylePage />
  </StrictMode>,
);
