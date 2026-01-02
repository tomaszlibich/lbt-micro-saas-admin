import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";

import { Home } from "./views/home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Login } from "./views/login";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
