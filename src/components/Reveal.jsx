import { useEffect, useRef } from "react";

/* স্ক্রলে ভেসে-ওঠা র‍্যাপার
   from: "up" (ডিফল্ট) | "left" | "right" | "zoom" | "blur" | "wipe"
   delay: সেকেন্ডে স্তব্ধ-অনুক্রম */
export function Reveal({ as: Tag = "div", delay = 0, from = "up", className = "", children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const variant = from && from !== "up" ? ` from-${from}` : "";
  return (
    <Tag ref={ref} className={`reveal${variant} ${className}`} style={{ "--d": `${delay}s` }} {...rest}>
      {children}
    </Tag>
  );
}
