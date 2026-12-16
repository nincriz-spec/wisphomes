import { useEffect, useState } from "react";
import { FEATURED } from "./config.js";

// Shown only during development until TiDB is connected. After that, listings come from the "properties" table.
const STARTERS = [
  { id: "s1", name: "Modern 2-Storey House", location: "Laoag City", type: "House & Lot", deal: "sale", price: 6500000, beds: 4, baths: 3, sqm: 220, garage: null, photo_url: "/images/two-storey.jpg" },
  { id: "s2", name: "House with Private Pool", location: "Paoay", type: "House & Lot", deal: "sale", price: 9800000, beds: 5, baths: 4, sqm: 310, garage: null, photo_url: "/images/private-pool.jpg" },
  { id: "s3", name: "Garden Bungalow", location: "Batac City", type: "House & Lot", deal: "rent", price: 25000, beds: 3, baths: 2, sqm: 150, garage: null, photo_url: "/images/garden-bungalow.jpg" },
  { id: "s4", name: "Modern Villa with Pool", location: "San Nicolas", type: "House & Lot", deal: "sale", price: 12500000, beds: 5, baths: 4, sqm: 350, garage: 2, photo_url: "/images/villa.jpg" },
  { id: "s5", name: "Corner House with Pool", location: "Batac City", type: "House & Lot", deal: "sale", price: 7900000, beds: 4, baths: 3, sqm: null, garage: null, photo_url: "/images/corner-house.jpg" },
];

export function useProperties() {
  const [list, setList] = useState([]);
  const [state, setState] = useState("loading");
  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const res = await fetch("/api/properties");
        // 503 means .env.local is not filled in yet.
        if (import.meta.env.DEV && res.status === 503) {
          console.warn("TiDB is not connected yet, so the built-in listings are showing.");
          if (live) { setList(STARTERS); setState("ready"); }
          return;
        }
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const rows = await res.json();
        if (live) { setList(rows); setState("ready"); }
      } catch (err) {
        console.error("Could not load properties:", err.message);
        if (live) setState("error");
      }
    })();
    return () => { live = false; };
  }, []);
  return { list, state };
}

// filters: null shows the three featured ones; an object shows every match.
export function pick(list, filters, design) {
  if (!filters) {
    const first = (FEATURED[design] ?? FEATURED.b).map((n) => list.find((p) => p.name === n)).filter(Boolean);
    return [...first, ...list.filter((p) => !first.includes(p))].slice(0, 3);
  }
  const { location, type, deal, beds = 0, min = 0, max = Infinity } = filters;
  return list.filter((p) =>
    (!location || p.location === location) && (!type || p.type === type) && (!deal || p.deal === deal) &&
    (p.beds ?? 0) >= beds && p.price >= min && p.price <= max);
}

export const money = (p) => `₱${Number(p.price).toLocaleString("en-PH")}${p.deal === "rent" ? " / month" : ""}`;
export const dealText = (p) => (p.deal === "rent" ? "For rent" : "For sale");
export const place = (p) => `${p.location}, Ilocos Norte`;
export const facts = (p) => [
  [p.beds, p.beds === 1 ? "bed" : "beds"], [p.baths, p.baths === 1 ? "bath" : "baths"], [p.sqm, "sqm"], [p.garage, "car garage"],
].filter(([n]) => n);

export function message(state, shown) {
  if (state === "loading") return "Loading properties…";
  if (state === "error") return "We couldn’t load the properties. Please refresh, or send us a message.";
  return shown.length ? "" : "No properties match yet. Try another area or budget, or tell us what you need.";
}

export const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
