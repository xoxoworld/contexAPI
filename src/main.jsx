import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { NumberProvider } from "./contexts/NumberProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <NumberProvider>
      <App />
    </NumberProvider>
  </StrictMode>,
);
