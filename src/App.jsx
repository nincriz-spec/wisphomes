import { DESIGN } from "./config.js";
import DesignA from "./DesignA.jsx";
import DesignB from "./DesignB.jsx";
import DesignC from "./DesignC.jsx";

const DESIGNS = { a: DesignA, b: DesignB, c: DesignC };

const asked = new URLSearchParams(window.location.search).get("design");
const design = DESIGNS[asked] ? asked : DESIGN;

const Page = DESIGNS[design] ?? DesignC;

export default function App() {
  return <div className={DESIGNS[design] ? design : "c"} id="top"><Page /></div>;
}
