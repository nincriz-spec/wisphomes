import { useRef, useState } from "react";
import { LOCATIONS, TYPES, MESSENGER } from "./config.js";
import { useProperties, pick, money, dealText, place, message, goTo } from "./data.js";
import { Logo, Facts, Select, LeadForm, Footer } from "./shared.jsx";
import { Photo } from "./photos.jsx";

const TABS = { sale: "Buy", rent: "Rent", lots: "Lots" };
const MAX = {
  sale: [["", "Any budget"], ["5000000", "₱5,000,000"], ["8000000", "₱8,000,000"], ["10000000", "₱10,000,000"], ["15000000", "₱15,000,000"]],
  rent: [["", "Any budget"], ["15000", "₱15,000"], ["25000", "₱25,000"], ["50000", "₱50,000"]],
};
const KINDS = [["House & Lot", "Ready to move in"], ["Lots", "Residential & farm"], ["Rentals", "Monthly & long-term"]];
const SERVICES = [
  ["Buy a home", "We match you with homes in your budget and go with you to every viewing."],
  ["Sell your property", "We list, photograph and promote your property to serious buyers."],
  ["Rentals", "Find a monthly or long-term place, or let us find tenants for you."],
  ["Papers & financing", "Help with titles, bank loans and Pag-IBIG, step by step."],
];

export default function DesignB() {
  const { list, state } = useProperties();
  const dialog = useRef(null);
  const [filters, setFilters] = useState(null);
  const [tab, setTab] = useState("sale");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("House & Lot");
  const [beds, setBeds] = useState("3");
  const [max, setMax] = useState("8000000");
  const [area, setArea] = useState("Laoag City");
  const [looking, setLooking] = useState("");
  const shown = pick(list, filters, "b");
  const note = message(state, shown);
  const featured = list.find((p) => p.name === "House with Private Pool");

  const show = (f) => { setFilters(f); goTo("properties"); };
  const ask = (text) => { setLooking(text); dialog.current.showModal(); };
  const link = (fn) => (e) => { e.preventDefault(); fn(); };

  function changeTab(t) {
    setTab(t);
    setMax(t === "sale" ? "8000000" : "");
    setType(t === "lots" ? "Lot" : "House & Lot");
    setBeds(t === "sale" ? "3" : "0");
  }
  const search = () => show({ location, type, deal: tab === "rent" ? "rent" : "sale", beds: Number(beds), max: max ? Number(max) : Infinity });

  const MessageUs = ({ className }) => MESSENGER
    ? <a className={className} href={MESSENGER} target="_blank" rel="noopener noreferrer">Message us</a>
    : <button className={className} onClick={() => ask("")}>Message us</button>;

  return (
    <>
      <header className="wrap bar">
        <Logo />
        <nav aria-label="Main">
          <a href="#properties">Properties</a>
          <a href="#contact" onClick={link(() => ask("I want to sell my property"))}>Sell with us</a>
          <a href="#areas">Areas</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <MessageUs className="btn navy top-btn" />
      </header>

      <main>
        <section className="wrap hero">
          <div>
            <p className="pill">New listings every week</p>
            <h1>Your next home is <em>closer</em> than you think.</h1>
            <p className="sub">Houses, lots and rentals across Ilocos Norte. We help you find the right place, visit it, and handle the papers with you.</p>
            <div className="acts">
              <a className="btn" href="#properties">Browse properties</a>
              <button className="btn line" onClick={() => ask("I want to sell my property")}>Sell your property</button>
            </div>
            <dl>{KINDS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </div>
          <div className="shots">
            <Photo className="big" src="/images/hero-pool.jpg" alt="Modern house with a private pool" />
            <Photo className="small" src="/images/garden-bungalow.jpg" alt="White bungalow with a garden" />
            {featured && (
              <div className="float"><span>Featured · {featured.location}</span><b>{money(featured)}</b><i>{featured.beds} beds · Private pool</i></div>
            )}
          </div>
        </section>

        <form className="wrap finder" onSubmit={link(search)}>
          <div className="panel">
            <div className="tabs" role="group" aria-label="Looking to">
              {Object.entries(TABS).map(([k, t]) => <button type="button" key={k} aria-pressed={tab === k} onClick={() => changeTab(k)}>{t}</button>)}
            </div>
            <div className="fields">
              <Select label="Location" value={location} onChange={setLocation} options={[["", "Any area"], ...LOCATIONS.map((l) => [l, l])]} />
              <Select label="Type" value={type} onChange={setType} options={[["", "Any type"], ...TYPES.map((t) => [t, t])]} />
              <Select label="Bedrooms" value={beds} onChange={setBeds} options={[["0", "Any"], ...["1", "2", "3", "4", "5"].map((n) => [n, `${n}+`])]} />
              <Select label="Max budget" value={max} onChange={setMax} options={tab === "rent" ? MAX.rent : MAX.sale} />
              <button className="btn">Search</button>
            </div>
          </div>
        </form>

        <section className="wrap sec" id="properties">
          <p className="eyebrow">Featured</p>
          <div className="head">
            <h2>Properties this week</h2>
            <button className="btn line" onClick={() => setFilters(filters ? null : {})}>{filters ? "Show featured" : "See all listings"}</button>
          </div>
          <p role="status" className="note">{note}</p>
          <div className={`cards n${Math.min(shown.length, 3)}`}>
            {shown.map((p) => (
              <article key={p.id}>
                <div className="pic">{p.photo_url && <Photo src={p.photo_url} alt={p.name} sizes="(max-width:760px) 100vw, 640px" />}<span className="tag">{dealText(p)}</span></div>
                <div className="body">
                  <p className="price">{money(p)}</p>
                  <h3><button onClick={() => ask(`${p.name}, ${p.location}`)} aria-label={`Ask about ${p.name}`}>{p.name}</button></h3>
                  <p className="place"><span>{p.location}</span><span>{place(p)}</span></p>
                  <Facts p={p} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="areas" id="areas">
          <div className="wrap">
            <div>
              <p className="eyebrow">Areas we serve</p>
              <h2>We know Ilocos Norte.</h2>
              <p>From the city to the coast, we can show you homes, lots and rentals in the area you want.</p>
            </div>
            <div className="chips" role="group" aria-label="Show properties by area">
              {LOCATIONS.map((l) => <button key={l} aria-pressed={area === l} onClick={() => { setArea(l); show({ location: l }); }}>{l}</button>)}
            </div>
          </div>
        </section>

        <section className="wrap sec" id="about">
          <p className="eyebrow">What we do</p>
          <h2>More than just listings</h2>
          <ol className="services">{SERVICES.map(([t, d], i) => <li key={t}><span>0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </section>

        <section className="wrap" id="contact">
          <div className="cta">
            <div>
              <h2>Let's find your home.</h2>
              <p>Tell us what you're looking for and we'll send you available properties on Messenger.</p>
              <div className="acts"><MessageUs className="btn white" /><button className="btn ghost" onClick={() => ask("")}>Schedule a viewing</button></div>
            </div>
            <Photo src="/images/garden-bungalow.jpg" alt="White bungalow with a garden" />
          </div>
        </section>
      </main>
      <Footer />

      <dialog ref={dialog} aria-labelledby="ask-title">
        <button className="close" aria-label="Close" onClick={() => dialog.current.close()}>×</button>
        <h2 id="ask-title">Tell us what you need</h2>
        <p>Send your details and we'll message you with homes that match.</p>
        <LeadForm looking={looking} setLooking={setLooking} />
      </dialog>
    </>
  );
}
