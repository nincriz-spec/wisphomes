import { DESIGN } from "./config.js";
import DesignA from "./DesignA.jsx";
import DesignB from "./DesignB.jsx";

const asked = new URLSearchParams(window.location.search).get("design");
const design = ["a", "b"].includes(asked) ? asked : DESIGN;

export default function App() {
  return <div className={design} id="top">{design === "b" ? <DesignB /> : <DesignA />}</div>;
}
