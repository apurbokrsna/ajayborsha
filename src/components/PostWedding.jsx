import { useMemo, useState } from "react";
import { POST_WEDDING } from "../content.js";
import { toBn } from "../utils.js";
import { Reveal } from "./Reveal.jsx";
import { SectionHead } from "./SectionHead.jsx";

/* ছবি না থাকলে (বা ফাইল না পাওয়া গেলে) সুন্দর প্লেসহোল্ডার দেখায় */
function PostMedia({ p }) {
  const candidates = useMemo(() => {
    if (!p.img) return [];
    const base = p.img.replace(/\.(jpe?g|png|webp)$/i, "");
    return [...new Set([p.img, `${base}.png`, `${base}.webp`, `${base}.jpeg`])];
  }, [p.img]);
  const [idx, setIdx] = useState(0);

  if (!p.img || idx >= candidates.length) {
    return (
      <div className="post-media is-empty">
        <div className="img-ph">
          <span className="ph-label">{p.placeholder}</span>
          <small>{p.note}</small>
        </div>
      </div>
    );
  }

  return (
    <div className="post-media">
      <img
        src={candidates[idx]}
        alt={p.alt}
        loading="lazy"
        onError={() => setIdx((i) => i + 1)}
      />
    </div>
  );
}

export function PostWedding() {
  return (
    <section id="after" className="section post-band">
      <div className="container">
        <SectionHead lede="বিয়ে এখনো বাকি — কিন্তু ছবিগুলো দেখেই বোঝা যাচ্ছে সংসারে কী কী ঘটতে চলেছে। ভবিষ্যদ্বাণীগুলো ছবির সাথেই মিলিয়ে নাও — মিলে গেলে দোষ বর-বউ কারও নয়।">
          বিয়ের পরে <em>যা হবে</em>
        </SectionHead>

        <div className="post-grid">
          {POST_WEDDING.map((p, i) => (
            <Reveal key={p.title} delay={Math.min((i % 2) * 0.06, 0.06)} className="post-card">
              <PostMedia p={p} />
              <div className="post-body">
                <span className="post-no">পরিস্থিতি {toBn(String(i + 1).padStart(2, "0"))}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="post-note">
          সবটাই ছবির মজা — বাস্তবে যা হবে, সেটাই সবচেয়ে সুন্দর। (আর হ্যাঁ, ঝাড়ুর ব্যাপারটা সত্যি।)
        </p>
      </div>
    </section>
  );
}
