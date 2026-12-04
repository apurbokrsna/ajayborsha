import { Reveal } from "./Reveal.jsx";

/* সেকশন শিরোনাম — অলংকার নয়, শুধু শিরোনাম আর এক লাইন ভূমিকা */
export function SectionHead({ children, lede, align = "left" }) {
  return (
    <Reveal className={align === "center" ? "sec-head center" : "sec-head"}>
      <h2>{children}</h2>
      {lede && <p>{lede}</p>}
    </Reveal>
  );
}
