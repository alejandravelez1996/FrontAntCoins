import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { GastosProvider } from "./context/GastosContext.jsx";
import App from "./App.jsx";

import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <GastosProvider>
        <App />
      </GastosProvider>
    </BrowserRouter>
  </StrictMode>
);