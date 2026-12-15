import { useState } from "react";
import { NAME, INITIALS, ADDRESS, MOBILE, EMAIL, MESSENGER, FACEBOOK, INSTAGRAM } from "./config.js";
import { facts } from "./data.js";

export const Logo = () => <a className="logo" href="#top"><span>{INITIALS}</span>{NAME}</a>;

export const Facts = ({ p, max = 4 }) => (
  <p className="facts">{facts(p).slice(0, max).map(([n, t]) => <span key={t}><b>{n}</b> {t}</span>)}</p>
);

export function Select({ label, value, onChange, options }) {
  return (
    <label className="pick">{label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  );
}

export function LeadForm({ looking, setLooking }) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus("");
    let ok = false;
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: d.name, mobile: d.mobile, looking_for: looking }),
      });
      ok = res.ok;
    } catch (err) {
      console.error("Could not send the request:", err.message);
    }
    setSending(false);
    if (!ok) return setStatus("That didn’t send. Please check your details and try again.");
    form.reset();
    setLooking("");
    setStatus("Got it. We’ll message you to set the schedule.");
  }

  return (
    <form className="lead" onSubmit={submit}>
      <input name="name" aria-label="Full name" placeholder="Full name" autoComplete="name" maxLength={120} required />
      <input name="mobile" aria-label="Mobile number" placeholder="Mobile number" type="tel" autoComplete="tel" minLength={7} maxLength={30} required />
      <input aria-label="Looking for" placeholder="Looking for: House, lot, condo or rental" value={looking} onChange={(e) => setLooking(e.target.value)} maxLength={300} required />
      <button className="btn" disabled={sending}>{sending ? "Sending…" : "Schedule a Viewing"}</button>
      <p role="status">{status}</p>
    </form>
  );
}

const social = [["Facebook", FACEBOOK], ["Instagram", INSTAGRAM], ["Messenger", MESSENGER]].filter(([, url]) => url);
const reach = [
  MOBILE && <a key="m" href={`tel:${MOBILE.replace(/[^\d+]/g, "")}`}>{MOBILE}</a>,
  EMAIL && <a key="e" href={`mailto:${EMAIL}`}>{EMAIL}</a>,
].filter(Boolean);
const dots = (items) => items.flatMap((x, i) => (i ? [" · ", x] : [x]));

export const Footer = () => (
  <footer>
    <div className="wrap cols">
      <div><Logo /><p>Homes, lots and rentals in Ilocos Norte.</p></div>
      <div>
        <h3>Contact</h3>
        <p>{ADDRESS}</p>
        {reach.length > 0 && <p>{dots(reach)}</p>}
      </div>
      {social.length > 0 && (
        <div>
          <h3>Follow us</h3>
          <p>{dots(social.map(([t, url]) => <a key={t} href={url} target="_blank" rel="noopener noreferrer">{t}</a>))}</p>
        </div>
      )}
    </div>
    <p className="credit">© {new Date().getFullYear()} {NAME} · Website by <a href="https://thewispdigital.com" target="_blank" rel="noopener noreferrer"><b>WISP Digital</b></a></p>
  </footer>
);
