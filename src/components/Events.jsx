import { EVENTS } from "../content.js";
import { toBn } from "../utils.js";
import { Reveal } from "./Reveal.jsx";
import { SectionHead } from "./SectionHead.jsx";

export function Events() {
  return (
    <section id="events" className="section band-dark">
      <div className="container">
        <SectionHead lede="১২–১৪ ডিসেম্বর ২০২৬। তিনদিনই পেট ভরে খাওয়া — ডায়েট আপাতত বাতিল, পরের সপ্তাহে দেখা যাবে।">
          তিনদিনের <em>উৎসব</em>
        </SectionHead>

        <div className="event-grid">
          {EVENTS.map((e, i) => (
            <Reveal as="article" key={e.id} delay={Math.min(i * 0.05, 0.1)} className="event-card">
              <div className="event-media">
                <img src={e.img} alt={e.alt} loading="lazy" />
                <span className="event-day">দিন {toBn(i + 1)}</span>
              </div>
              <div className="event-body">
                <span className="event-kicker">{e.day}</span>
                <h3>{e.bn}</h3>
                <p className="event-date">{e.date}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
