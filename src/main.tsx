import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
import App from "./app";
createRoot(document.getElementById("root")!).render(<App />);
