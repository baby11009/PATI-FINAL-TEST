import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@styles/base.css"
import "@styles/index.css";
import { ProductPage } from "@/pages";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ProductPage />
  </StrictMode>,
);
