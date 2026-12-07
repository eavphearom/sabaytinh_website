import AuthProvider from "./context/AuthProvider";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ScrollToTop from "./components/common/ScrollToTop.jsx";
import Scrollbars from "./components/common/Scrollbars.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Scrollbars />
    <ScrollToTop />
    <AuthProvider><App /></AuthProvider>
  </BrowserRouter>,
);
