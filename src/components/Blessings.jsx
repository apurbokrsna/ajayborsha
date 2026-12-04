import { useEffect, useState } from "react";
import { toBn } from "../utils.js";
import { SectionHead } from "./SectionHead.jsx";
import { Reveal } from "./Reveal.jsx";

const COMING_LABELS = {
  holud: "গায়ে হলুদে আসছেন",
  biye: "বিয়েতে আসছেন",
  boubhat: "বৌভাতে আসছেন",
  sob: "তিনদিনই আসছেন",
  dur: "দূর থেকে আশীর্বাদ",
};

export function Blessings() {
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [coming, setComing] = useState("");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const [formError, setFormError] = useState("");

  async function loadWishes() {
    setLoading(true);
    try {
      const res = await fetch("/api/blessings");
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        console.error("blessings load:", data?.error);
        throw new Error();
      }
      setWishes(Array.isArray(data) ? data : []);
      setLoadError("");
    } catch {
      setLoadError("দেয়ালটা এখন একটু বন্ধ — একটু পরে আবার দেখো।");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWishes();
  }, []);

  async function send(e) {
    e.preventDefault();
    if (!name.trim() || !msg.trim()) {
      setFormError("নাম আর আশীর্বাদ — দুটোই লিখতে হবে।");
      return;
    }
    setSending(true);
    setFormError("");
    setNotice("");
    try {
      const res = await fetch("/api/blessings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message: msg, coming }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 400 && data.error) throw new Error(data.error);
        console.error("blessings post:", data?.error);
        throw new Error("পাঠানো যায়নি — একটু পরে আবার চেষ্টা করো।");
      }
      setNotice(data.message || "আশীর্বাদ পাঠানো হয়েছে — অনুমোদনের পর সাইটে দেখা যাবে।");
      setName("");
      setMsg("");
      setComing("");
    } catch (err) {
      setFormError(err.message || "পাঠানো যায়নি।");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="ashirbad" className="bless-band">
      <div className="container">
        <SectionHead lede="দুটো মিষ্টি কথা লিখে যাও। নতুন আশীর্বাদ প্রথমে লুকানো থাকে — অনুমোদনের পর সাইটের দেয়ালে দেখা যাবে। (তিনদিনই এলে আলাদা করে বলো, বউ খুশি হবে।)">
          আশীর্বাদ <em>দিয়ে যান</em>
        </SectionHead>

        <div className="bless-layout">
          {/* ফর্ম */}
          <Reveal className="bless-form-card">
            <div className="bless-form-head">
              <h3>তোমার আশীর্বাদ</h3>
              <span>এক মিনিটের কাজ</span>
            </div>

            <form onSubmit={send}>
              <label className="field">
                <span>তোমার নাম</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: পিসি, রাহুল"
                  maxLength={80}
                />
              </label>

              <label className="field">
                <span>আশীর্বাদ / মজার স্মৃতি</span>
                <textarea
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  rows={4}
                  placeholder="ভালোবাসা, মজার স্মৃতি বা গানের অনুরোধ…"
                  maxLength={1000}
                />
              </label>

              <label className="field">
                <span>আসছো তো?</span>
                <select value={coming} onChange={(e) => setComing(e.target.value)}>
                  <option value="">বেছে নাও</option>
                  <option value="holud">গায়ে হলুদে আসছি</option>
                  <option value="biye">বিয়েতে আসছি</option>
                  <option value="boubhat">বৌভাতে আসছি</option>
                  <option value="sob">তিনদিনই আসছি</option>
                  <option value="dur">দূর থেকে আশীর্বাদ পাঠালাম</option>
                </select>
              </label>

              <button className="btn btn-solid" type="submit" style={{ width: "100%" }} disabled={sending}>
                {sending ? "পাঠানো হচ্ছে…" : "আশীর্বাদ পাঠাও"}
              </button>

              {notice && <p className="bless-notice" role="status">✓ {notice}</p>}
              {formError && <p className="bless-error" role="alert">{formError}</p>}
            </form>

            <p className="bless-hint">
              পাঠানোর পর আশীর্বাদটা লুকানো থাকবে — অনুমোদনের পর দেয়ালে দেখা যাবে।
            </p>
          </Reveal>

          {/* দেয়াল */}
          <Reveal delay={0.06} className="bless-wall">
            <div className="bless-wall-head">
              <h3>ভালোবাসার দেয়াল</h3>
              <span className="bless-count">
                {loading ? "লোড হচ্ছে…" : `${toBn(wishes.length)}টি প্রকাশিত`}
              </span>
            </div>

            {loading && <p className="bless-empty">আশীর্বাদগুলো আসছে…</p>}

            {!loading && loadError && (
              <p className="bless-empty">{loadError}</p>
            )}

            {!loading && !loadError && wishes.length === 0 && (
              <p className="bless-empty">
                এখনো কোনো আশীর্বাদ প্রকাশ হয়নি — তুমিই প্রথম হতে পারো!
              </p>
            )}

            {!loading && !loadError && wishes.length > 0 && (
              <div className="bless-list">
                {wishes.map((w) => (
                  <article className="bless-wish" key={w.id}>
                    <div className="bless-wish-top">
                      <b>{w.name}</b>
                      <span>{COMING_LABELS[w.coming] || "শুভাকাঙ্ক্ষী"}</span>
                    </div>
                    <p>{w.message}</p>
                  </article>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
