import { useState } from "react";
import Landing from "./Landing";
import Cotizr from "./Cotizr";

export default function App() {
  const [view, setView] = useState("landing"); // "landing" | "app"
  return view === "landing"
    ? <Landing onStart={() => setView("app")} />
    : <Cotizr onBack={() => setView("landing")} />;
}