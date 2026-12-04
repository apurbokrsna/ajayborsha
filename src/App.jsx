import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./styles.css";
import { Icon } from "./icons.jsx";
import { Hero } from "./components/Hero.jsx";
import { Countdown } from "./components/Countdown.jsx";
import { Family } from "./components/Family.jsx";
import { Events } from "./components/Events.jsx";
import { Biye101 } from "./components/Biye101.jsx";
import { Gallery } from "./components/Gallery.jsx";
import { Venue } from "./components/Venue.jsx";
import { PostWedding } from "./components/PostWedding.jsx";
import { Blessings } from "./components/Blessings.jsx";
import { Footer } from "./components/Footer.jsx";

function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > 800);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      className={`to-top ${show ? "show" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="ওপরে যাও"
    >
      <Icon n="up" size={19} />
    </button>
  );
}

export default function App() {
  return (
    <>
      <Hero />
      <Countdown />
      <Family />
      <Events />
      <Biye101 />
      <Gallery />
      <Venue />
      <PostWedding />
      <Blessings />
      <Footer />
      <ToTop />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
