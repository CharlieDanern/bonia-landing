import React from "react";
import ReactDOM from "react-dom/client";
import Retail from "./Retail.jsx";
import "./retail.css";

// the build writes the page's first picture into retail.html (vite.config.js); taken over here, or drawn when it is not there (dev)
const root = document.getElementById("root");
const page = (
  <React.StrictMode>
    <Retail />
  </React.StrictMode>
);
if (root.firstElementChild) ReactDOM.hydrateRoot(root, page);
else ReactDOM.createRoot(root).render(page);
