import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/variables.css";
import "./styles/global.css";
import "./styles/navbar.css";
import "./styles/home-hero.css";
import "./styles/waste-bins.css";
import "./styles/sorting-tray.css";
import "./styles/truckJourney.css";
import "./styles/wasteTransformation.css";
import "./styles/policyCompliance.css";
import "./styles/pickup.css";
import "./styles/eventRegistration.css";
import "./styles/whereWasteGoes.css";
import "./styles/responsive.css";
import App from "./App.jsx";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
