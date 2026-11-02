import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { PhoneRecorder } from "./voice/PhoneRecorder";
import "./index.css";

// ?rec=1 → the phone teleprompter recorder (opened from the QR in the voice studio)
const phone = new URLSearchParams(location.search).has("rec");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {phone ? <PhoneRecorder /> : <App />}
  </StrictMode>,
);
