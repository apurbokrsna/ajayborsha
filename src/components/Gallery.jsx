import { useState } from "react";
import { GALLERY_PLACEHOLDERS } from "../content.js";
import { GALLERY_PHOTOS, Lightbox } from "./Lightbox.jsx";
import { Reveal } from "./Reveal.jsx";
import { SectionHead } from "./SectionHead.jsx";

function Placeholder({ label, note }) {
  return (
    <div className="img-ph">
      <span className="ph-label">{label}</span>
      <small>{note}</small>
    </div>
  );
}

export function Gallery() {
  const [lb, setLb] = useState(null);

  return (
    <section id="gallery" className="section band-ink gallery-band">
      <div className="container">
        <SectionHead lede="আমাদের মজার ছবি, আর তোমার ছবি রাখার ফাঁকা জায়গা। ছবিতে ক্লিক করলে বড় হবে — হাসি চেপে রাখার চেষ্টা করো।">
          মিষ্টি <em>মুহূর্ত</em>
        </SectionHead>
      </div>

      <div className="gal-bleed">
        <div className="gal">
          {GALLERY_PHOTOS.map((p, i) => (
            <Reveal
              as="figure"
              key={i}
              delay={Math.min((i % 3) * 0.06, 0.12)}
              className="zoomable"
              onClick={() => setLb(i)}
            >
              <img src={p.src} alt={p.caption} loading="lazy" />
            </Reveal>
          ))}
          {GALLERY_PLACEHOLDERS.map((g, i) => (
            <Reveal as="figure" key={`ph-${i}`} delay={Math.min((i % 3) * 0.06, 0.12)}>
              <Placeholder label={g.label} note={g.note} />
            </Reveal>
          ))}
        </div>
      </div>

      <div className="container">
        <p className="gal-hint">ছবিতে ক্লিক করো — বড় করে দেখো (আর কারও ছবি দেখে হাসলে চোখ রাঙিও না)।</p>
      </div>

      {lb !== null && (
        <Lightbox
          index={lb}
          onClose={() => setLb(null)}
          onNav={(d) => setLb((i) => (i + d + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)}
        />
      )}
    </section>
  );
}
