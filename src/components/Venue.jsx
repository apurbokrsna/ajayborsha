import { SITE, MENU_TEASER } from "../content.js";
import { Reveal } from "./Reveal.jsx";

const FAQS = [
  {
    q: "উপহার আনব?",
    a: "আশীর্বাদই যথেষ্ট! জোর করে কিছু আনতে হবে না — ভালোবাসাই সেরা উপহার। (তবে রসগোল্লা আনলে না করব না!)",
    open: true,
  },
  {
    q: "বাচ্চা বা সঙ্গে আরেকজন?",
    a: "অবশ্যই নিয়ে এসো! শুধু আশীর্বাদের ফর্মে জানিয়ে দাও কজন আসছ — রান্নার হিসেবটা মিলিয়ে নেব, নইলে বাড়তি প্লেটের দায় বর-বউয়ের।",
  },
  {
    q: "ছবি তোলা যাবে?",
    a: "হ্যাঁ, অবশ্যই! তুলে #AjayWedsBorsha ট্যাগে শেয়ার করো — সেরা ছবিটা বিয়ের অ্যালবামে জায়গা পাবে!",
  },
];

export function Venue() {
  return (
    <section id="venue" className="venue-band">
      <img className="venue-bg" src="images/bou_bhat.png" alt="" aria-hidden="true" />
      <div className="venue-shade" aria-hidden="true" />

      <div className="container venue-inner">
        <Reveal className="venue-copy">
          <h2>খালি পেটে <em>ফিরবেন না!</em></h2>
          <p className="venue-lede">বৌভাতের ভোজে সবাইকে চাই। ডায়েটের কথা সেদিন ভুলে যাও — ওটা পরের সোমবারের কাজ।</p>
          <ul className="menu-list">
            {MENU_TEASER.map((m) => (
              <li key={m}>
                <span>{m}</span>
                <span>·</span>
              </li>
            ))}
          </ul>
          <p className="menu-note">পুরো মেনু বিয়ের আগের দিন জানিয়ে দেওয়া হবে। মিষ্টি দই এক্সট্রা থাকবে — শেষ হলে দায় বর-বউয়ের নয়।</p>
        </Reveal>

        <Reveal delay={0.06} className="venue-card">
          <h3>ঠিকানা</h3>
          <p>
            <strong>{SITE.venueMain}</strong>
            <br />
            <span style={{ color: "var(--muted)" }}>{SITE.venueAddress}</span>
          </p>
          <div className="faq" style={{ marginTop: 18 }}>
            {FAQS.map((f) => (
              <details key={f.q} open={f.open}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
