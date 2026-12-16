import { useState } from "react";
import { LOCATIONS, TYPES } from "./config.js";
import { useProperties, pick, money, dealText, place, message, goTo } from "./data.js";
import { Logo, Facts, Select, LeadForm, Footer } from "./shared.jsx";
import { Photo } from "./photos.jsx";

const BUDGETS = { any: ["Any budget", 0, Infinity], rent: ["Up to ₱50K / month", 0, 50000], low: ["₱1M – ₱3M", 1e6, 3e6], mid: ["₱3M – ₱8M", 3e6, 8e6], high: ["₱8M and up", 8e6, Infinity] };
const PERKS = [["Verified", "listings"], ["Free", "site viewings"], ["Help with", "financing"], ["Fast", "replies on Messenger"]];
const WHY = [
  ["Checked titles", "We review documents before we list a property."],
  ["Site viewings", "Visit in person, or ask for a video walkthrough."],
  ["Financing help", "Guidance on bank loans and Pag-IBIG."],
  ["For OFW buyers", "Buy from abroad with updates on every step."],
];
const STEPS = [
  ["Tell us what you need", "Your budget, location and the kind of home you want."],
  ["Visit the properties", "We set the schedule and go with you to every viewing."],
  ["Get your keys", "We help with the papers, payment and turnover."],
];

export default function DesignA() {
  const { list, state } = useProperties();
  const [filters, setFilters] = useState(null);
  const [location, setLocation] = useState("Laoag City");
  const [type, setType] = useState("House & Lot");
  const [budget, setBudget] = useState("mid");
  const [looking, setLooking] = useState("");
  const shown = pick(list, filters, "a");
  const note = message(state, shown);

  const show = (f) => { setFilters(f); goTo("properties"); };
  const ask = (text) => { setLooking(text); goTo("contact"); };
  const link = (fn) => (e) => { e.preventDefault(); fn(); };

  return (
    <>
      <header className="hero">
        <div className="wrap bar">
          <Logo />
          <nav aria-label="Main">
            <a href="#properties" onClick={link(() => show({ deal: "sale" }))}>Buy</a>
            <a href="#properties" onClick={link(() => show({ deal: "rent" }))}>Rent</a>
            <a href="#contact" onClick={link(() => ask("I want to sell my property"))}>Sell</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn top-btn" href="#contact">Schedule a Viewing</a>
        </div>
        <div className="wrap lead-in">
          <p className="eyebrow">Homes · Lots · Condos · Rentals</p>
          <h1>Find a home you'll love coming back to.</h1>
          <p className="sub">Houses, lots and rentals in Ilocos Norte, with a trusted local agent to guide you from first viewing to the keys.</p>
          <form className="search" onSubmit={link(() => show({ location, type, min: BUDGETS[budget][1], max: BUDGETS[budget][2] }))}>
            <Select label="Location" value={location} onChange={setLocation} options={[["", "Any area"], ...LOCATIONS.map((l) => [l, l])]} />
            <Select label="Property type" value={type} onChange={setType} options={[["", "Any type"], ...TYPES.map((t) => [t, t])]} />
            <Select label="Budget" value={budget} onChange={setBudget} options={Object.entries(BUDGETS).map(([k, b]) => [k, b[0]])} />
            <button className="btn">Search</button>
          </form>
        </div>
      </header>

      <div className="perks"><ul className="wrap">{PERKS.map(([b, t]) => <li key={b}><b>{b}</b> {t}</li>)}</ul></div>

      <main>
        <section className="wrap sec" id="properties">
          <p className="eyebrow">Featured properties</p>
          <div className="head">
            <h2>Homes ready to view</h2>
            <button className="text" onClick={() => setFilters(filters ? null : {})}>{filters ? "Show featured" : "View all properties"} →</button>
          </div>
          <p role="status" className="note">{note}</p>
          <div className="cards">
            {shown.map((p) => (
              <article key={p.id}>
                <div className="pic">{p.photo_url && <Photo src={p.photo_url} alt={p.name} sizes="(max-width:760px) 100vw, 640px" />}<span className="tag">{dealText(p)}</span></div>
                <div className="body">
                  <p className="price">{money(p)}</p>
                  <h3><button onClick={() => ask(`${p.name}, ${p.location}`)} aria-label={`Ask about ${p.name}`}>{p.name}</button></h3>
                  <p className="place">{place(p)}</p>
                  <Facts p={p} max={3} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="why" id="about">
          <div className="wrap">
            <Photo src="/images/corner-house.jpg" alt="Modern white house beside a pool" />
            <div>
              <p className="eyebrow">Why choose us</p>
              <h2>A local agent who knows the area.</h2>
              <p className="sub">We help families and investors find the right property, with honest advice, clear papers and someone to answer your questions at every step.</p>
              <div className="tiles">{WHY.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
            </div>
          </div>
        </section>

        <section className="wrap sec">
          <p className="eyebrow">How it works</p>
          <h2>Three simple steps</h2>
          <ol className="steps">{STEPS.map(([t, d], i) => <li key={t}><span>0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </section>

        <section className="wrap cta-wrap" id="contact">
          <div className="cta">
            <div><h2>Ready to see a property?</h2><p>Send your details and we'll message you with available homes that match your budget.</p></div>
            <LeadForm looking={looking} setLooking={setLooking} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
