import { useEffect } from "react";
import { Icon } from "../icons.jsx";
import { toBn } from "../utils.js";

export const GALLERY_PHOTOS = [
  { src: "images/weds.jpg", caption: "সিঁদুরদান — শুভ বিবাহের মুহূর্ত" },
  { src: "images/gaye_holud.png", caption: "গায়ে হলুদ — হলুদ মাখামাখি, বাঁচার উপায় নেই!" },
  { src: "images/bou_bhat.png", caption: "বৌভাত — প্রথম পরিবেশন, প্রথম ঘায়েই বাজিমাত!" },
  { src: "images/bride_groom.jpg", caption: "বর আর বউ — কুল পোজে!" },
  { src: "images/boss.png", caption: "বাড়ির বস কে? তর্ক এখনো চলছে…" },
  { src: "images/paisa.png", caption: "পয়সা আর প্রতিশ্রুতি — মাইনে এখন বউয়ের হাতে!" },
  { src: "images/gallery-couple-1.jpg", caption: "গ্রামের বাড়ির পাশে — আমাদের আড্ডা" },
  { src: "images/gallery-couple-2.jpg", caption: "আকাশের নিচে — আমাদের ছোট্ট পৃথিবী" },
  { src: "images/gallery-couple-3.jpg", caption: "গোলাপি ওড়নায় — সেই বিকেল" },
];

export function Lightbox({ index, onClose, onNav }) {
  useEffect(() => {
    function key(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    }
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  const p = GALLERY_PHOTOS[index];
  return (
    <div className="lb" onClick={onClose} role="dialog" aria-label="ছবি বড় করে দেখো">
      <button className="lb-close" onClick={onClose}>বন্ধ করো <Icon n="close" size={13} /></button>
      <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); onNav(-1); }} aria-label="আগের ছবি">
        <Icon n="chevL" size={20} />
      </button>
      <img src={p.src} alt={p.caption} onClick={(e) => e.stopPropagation()} />
      <figcaption>{p.caption}</figcaption>
      <div className="lb-count">{toBn(index + 1)} / {toBn(GALLERY_PHOTOS.length)}</div>
      <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); onNav(1); }} aria-label="পরের ছবি">
        <Icon n="chevR" size={20} />
      </button>
    </div>
  );
}
