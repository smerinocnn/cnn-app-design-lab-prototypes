import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { loadProfile } from "./data.js";
import { App } from "./App.jsx";
import "./index.css";

if (!window.location.hash) {
  const profile = loadProfile();
  const start = profile.onboarded ? "#/morning/conversation" : "#/onboarding";
  window.history.replaceState(null, "", start);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
