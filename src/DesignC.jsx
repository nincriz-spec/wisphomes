import { useState } from "react";
import { NAME, LOCATIONS, TYPES } from "./config.js";
import { useProperties, pick, money, dealText, place, message, goTo } from "./data.js";
import { Facts, Select, LeadForm, Footer } from "./shared.jsx";
import { Photo } from "./photos.jsx";
import "./luxe.css";

const BUDGETS = { any: ["Any price", 0, Infinity], rent: ["Up to ₱50K / month", 0, 50000], low: ["Up to ₱5M", 50001, 5e6], mid: ["₱5M – ₱10M", 5e6, 1e7], high: ["₱10M and up", 1e7, Infinity] };
const KINDS = [
  ["houses", "Houses and lots", "Family homes and villas, ready to move into.", { type: "House & Lot", deal: "sale" }],
  ["rentals", "Rentals", "Monthly and long-term stays across the province.", { deal: "rent" }],
  ["lots", "Land", "Residential and farm lots, from town to coast.", { type: "Lot" }],
];
const PROMISES = [
  ["Papers checked first", "We review the title and documents before a property is listed."],
  ["Viewings on your time", "Walk through in person, or ask us for a video tour."],
  ["Help with financing", "Guidance on bank loans and Pag-IBIG, step by step."],
  ["Made easy for OFWs", "Buy from abroad with updates from first call to turnover."],
];

export default function DesignC() {
  const { list, state } = useProperties();
  const [filters, setFilters] = useState(null);
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("any");
  const [looking, setLooking] = useState("");
  const [menu, setMenu] = useState(false);
  const shown = pick(list, filters, "c");
  const note = message(state, shown);

  const show = (f) => { setFilters(f); goTo("properties"); };
  const ask = (text) => { setLooking(text); goTo("contact"); };
  const link = (fn) => (e) => { e.preventDefault(); setMenu(false); fn(); };

  return (
    <>
      <header className="hero">
        <Photo src="hero" alt="" eager className="bg" />
        <div className="wrap bar">
          <a className="logo" href="#top">{NAME}</a>
          <nav id="menu" aria-label="Main" className={menu ? "open" : ""} onClick={() => setMenu(false)}>
            <a href="#properties" onClick={link(() => show({ deal: "sale" }))}>Buy</a>
            <a href="#properties" onClick={link(() => show({ deal: "rent" }))}>Rent</a>
            <a href="#contact" onClick={link(() => ask("I want to sell my property"))}>Sell</a>
            <a href="#areas">Areas</a>
            <a href="#about">About</a>
          </nav>
          <a className="btn gold book" href="#contact">Book a viewing</a>
          <button className="toggle" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"}</button>
        </div>

        <div className="wrap intro">
          <h1>Come home to something beautiful</h1>
          <p>Fine houses, land and rentals across Ilocos Norte, with a local agent beside you from the first viewing to the keys.</p>
          <div className="acts">
            <button className="btn gold" onClick={() => show(null)}>View homes</button>
            <button className="btn glass" onClick={() => ask("I want to sell my property")}>Sell your property</button>
          </div>
        </div>

        <form className="wrap finder" onSubmit={link(() => show({ location, type, min: BUDGETS[budget][1], max: BUDGETS[budget][2] }))}>
          <div>
            <Select label="Location" value={location} onChange={setLocation} options={[["", "Anywhere in Ilocos Norte"], ...LOCATIONS.map((l) => [l, l])]} />
            <Select label="Property" value={type} onChange={setType} options={[["", "Any type"], ...TYPES.map((t) => [t, t])]} />
            <Select label="Price" value={budget} onChange={setBudget} options={Object.entries(BUDGETS).map(([k, b]) => [k, b[0]])} />
            <button className="btn ink">Search homes</button>
          </div>
        </form>
      </header>

      <main>
        <section className="wrap kinds">
          <h2>However you want to live, there is a place for it here.</h2>
          <div>
            {KINDS.map(([photo, title, text, f]) => (
              <button key={photo} onClick={() => show(f)}>
                <Photo src={photo} alt="" sizes="(max-width:760px) 100vw, 400px" />
                <span><b>{title}</b>{text}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="wrap homes" id="properties">
          <div className="head">
            <h2>{filters ? "Homes for you" : "Selected homes"}</h2>
            <button className="btn rule" onClick={() => setFilters(filters ? null : {})}>{filters ? "Show selected homes" : "View all homes"}</button>
          </div>
          <p role="status" className="note">{note}</p>
          <div className={filters ? "grid" : "grid lead-first"}>
            {shown.map((p, i) => (
              <article key={p.id}>
                <div className="pic">
                  {p.photo_url && <Photo src={p.photo_url} alt={p.name} sizes={!filters && i === 0 ? "(max-width:900px) 100vw, 760px" : "(max-width:760px) 100vw, 440px"} />}
                  <span className="tag">{dealText(p)}</span>
                </div>
                <div className="body">
                  <div><h3><button onClick={() => ask(`${p.name}, ${p.location}`)} aria-label={`Ask about ${p.name}`}>{p.name}</button></h3><p className="place">{place(p)}</p></div>
                  <p className="price">{money(p)}</p>
                  <Facts p={p} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <Photo src="interior" alt="Bright living room with tall windows" sizes="(max-width:900px) 100vw, 50vw" />
          <div>
            <h2>A calmer way to buy a home</h2>
            <p>We know the towns, the streets and the paperwork. You get honest advice and one person who answers your questions at every step.</p>
            <dl>{PROMISES.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </div>
        </section>

        <section className="wrap towns" id="areas">
          <h2>Where would you like to live?</h2>
          <div role="group" aria-label="Show homes by area">
            {LOCATIONS.map((l) => <button key={l} onClick={() => show({ location: l })}>{l}</button>)}
          </div>
        </section>

        <section className="visit" id="contact">
          <Photo src="evening" alt="" className="bg" />
          <div className="wrap">
            <div><h2>See it in person</h2><p>Leave your details and we'll message you to arrange a viewing, or to suggest homes that match your budget.</p></div>
            <LeadForm looking={looking} setLooking={setLooking} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
