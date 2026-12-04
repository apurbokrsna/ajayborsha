import { FAMILY } from "../content.js";
import { Reveal } from "./Reveal.jsx";
import { SectionHead } from "./SectionHead.jsx";

export function Family() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead>
          দুই পরিবার, <em>এক পরিবার</em>
        </SectionHead>
        <div className="fam-grid">
          {FAMILY.map((f, i) => (
            <Reveal key={i} delay={Math.min(i * 0.05, 0.15)} className="fam">
              <div className="role">{f.role}</div>
              <div className="name">{f.name}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
