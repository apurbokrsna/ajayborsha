import { SITE } from "../content.js";

export function Hero() {
  return (
    <header className="hero" id="top">
      <img className="hero-bg" src="images/weds.jpg" alt="সিঁদুরদানের মুহূর্তে অজয় আর বর্ষা" />
      <div className="hero-shade" aria-hidden="true" />

      {/* ওপরের ফিল্ম-মেটা */}
      <div className="container hero-meta enter" style={{ "--d": "0s" }}>
        <p className="meta-kicker">শুভ বিবাহ · ১৩ ডিসেম্বর ২০২৬</p>
        <p className="meta-names">শ্রী {SITE.groomFull} ও শ্রীমতী {SITE.brideFull}</p>
      </div>

      {/* নিচের নাম */}
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span className="enter" style={{ "--d": "0.12s" }}>অজয়</span>
            <em className="enter" style={{ "--d": "0.2s" }}>ও</em>
            <span className="enter" style={{ "--d": "0.26s" }}>বর্ষা</span>
          </h1>

          <p className="hero-line enter" style={{ "--d": "0.34s" }}>
            দুটি পরিবার, একটি নতুন শুরু — সেই শুরুতে তুমিও অংশীদার।
          </p>
        </div>
      </div>
    </header>
  );
}
