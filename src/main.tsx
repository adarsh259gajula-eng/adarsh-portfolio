import { createRoot, hydrateRoot } from "react-dom/client";
import { profile } from "./data/content";
import { App } from "./App";
import "./style.css";
document.title = profile.name + " | " + profile.roles[0];
const root = document.getElementById("root")!;
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
