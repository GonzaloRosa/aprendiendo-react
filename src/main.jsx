import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ContadorApp } from "./ContadorApp";
import "./style.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContadorApp />
  </StrictMode>
);
