import { StrictMode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element #root was not found.");

const path = location.pathname.replace(/index\.html$/, "");
const application = (
  <StrictMode>
    <App path={path} />
    <SpeedInsights />
  </StrictMode>
);
if (rootElement.childElementCount > 0) {
  hydrateRoot(rootElement, application);
} else {
  createRoot(rootElement).render(application);
}
