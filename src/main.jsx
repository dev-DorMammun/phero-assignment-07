import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const promise = fetch("../public/issues.json").then((res) => res.json());

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App promise={promise} />
  </StrictMode>
);
