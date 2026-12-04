import { GLOSSARY } from "../content.js";
import { Reveal } from "./Reveal.jsx";
import { SectionHead } from "./SectionHead.jsx";

export function Biye101() {
  return (
    <section id="biye101" className="section">
      <div className="container">
        <SectionHead lede="প্রথমবার বাঙালি বিয়েতে এলে? এই তালিকাটা পড়লেই তুমি একদম রেডি — উলু শুনে চমকে যেও না, ওটা আনন্দের সাউন্ড!">
          বাঙালি বিয়ে, <em>সহজ ভাষায়</em>
        </SectionHead>
        <div className="gloss">
          {GLOSSARY.map((g, i) => (
            <Reveal key={i} delay={Math.min((i % 2) * 0.05, 0.05)} className="g-item">
              <h4>{g.term}</h4>
              <p>{g.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
