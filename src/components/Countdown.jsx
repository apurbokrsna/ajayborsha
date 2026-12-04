import { SITE } from "../content.js";
import { toBn } from "../utils.js";
import { useCountdown } from "../hooks/useCountdown.js";
import { Reveal } from "./Reveal.jsx";

const UNITS = [
  { key: "d", label: "দিন" },
  { key: "h", label: "ঘণ্টা" },
  { key: "m", label: "মিনিট" },
  { key: "s", label: "সেকেন্ড" },
];

export function Countdown() {
  const c = useCountdown(SITE.weddingDate);
  const finished = new Date(SITE.weddingDate).getTime() <= Date.now();

  return (
    <section className="countdown" aria-label="বিয়ের কাউন্টডাউন">
      <Reveal className="container countdown-in">
        <h2 className="countdown-title">বিয়ের আর মাত্র…</h2>

        {finished ? (
          <p className="countdown-done">
            শুভ বিবাহ সম্পন্ন!<br />নবদম্পতিকে প্রাণভরে আশীর্বাদ করুন।
          </p>
        ) : (
          <div className="countdown-grid">
            {UNITS.map((u) => (
              <div className="countdown-cell" key={u.key}>
                <b>{toBn(String(c[u.key]).padStart(2, "0"))}</b>
                <span>{u.label}</span>
              </div>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}
