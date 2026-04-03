import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import ContextApiProvider from "./context/ContextApi.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ContextApiProvider>
        <App />
      </ContextApiProvider>
    </BrowserRouter>
  </StrictMode>,
);
