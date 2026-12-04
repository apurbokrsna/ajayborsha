// হাতে-আঁকা SVG আইকন সেট — বিয়ের সাইটের জন্য বাছাই করা
const P = {
  spark: <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />,
  heart: (
    <path d="M12 20.5S3.5 15.4 3.5 9.6A4.6 4.6 0 0 1 8.2 5c1.6 0 3 .9 3.8 2.2A4.6 4.6 0 0 1 15.8 5a4.6 4.6 0 0 1 4.7 4.6c0 5.8-8.5 10.9-8.5 10.9z" />
  ),
  utensils: (
    <>
      <path d="M7 2v20" />
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
    </>
  ),
  cal: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  tag: (
    <>
      <path d="M3.5 11.5V5a1.5 1.5 0 0 1 1.5-1.5h6.5l9 9-9 9-8-10z" />
      <circle cx="8.5" cy="8.5" r="1.4" />
    </>
  ),
  diya: (
    <>
      <path d="M12 2.5c2.2 3.2 3.4 5 3.4 7a3.4 3.4 0 0 1-6.8 0c0-2 1.2-3.8 3.4-7z" />
      <path d="M3.5 13.5h17c0 3.2-3.8 5.5-8.5 5.5s-8.5-2.3-8.5-5.5z" />
      <path d="M9 21.5h6" />
    </>
  ),
  expand: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  gift: (
    <>
      <rect x="3.5" y="8" width="17" height="3.5" rx="0.5" />
      <path d="M5.5 11.5V20h13v-8.5M12 8v12" />
      <path d="M12 8S7.5 8 6 6.6C4.9 5.6 6 4 7.6 4.6 9.3 5.3 12 8 12 8zm0 0s4.5 0 6-1.4c1.1-1-.1-2.6-1.6-2C14.7 5.3 12 8 12 8z" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5" />
      <circle cx="17" cy="9" r="2.6" />
      <path d="M16 15.2c2.6.3 4.6 1.8 5.5 4.8" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <circle cx="12" cy="13.2" r="3.4" />
      <path d="M8.5 7L10 4.5h4L15.5 7" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19C5 9 12 4 20 4c0 8-5 15-15 15z" />
      <path d="M5 19c3-6 7-10 12-12" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  chevL: <path d="M14 6l-6 6 6 6" />,
  chevR: <path d="M10 6l6 6-6 6" />,
  up: <path d="M12 19V5M5 12l7-7 7 7" />,
  hour: (
    <>
      <path d="M6 3h12M6 21h12" />
      <path d="M7.5 3c0 5 4.5 5.5 4.5 9s-4.5 4-4.5 9M16.5 3c0 5-4.5 5.5-4.5 9s4.5 4 4.5 9" />
    </>
  ),
};

export function Icon({ n, size = 18, sw = 1.6 }) {
  return (
    <span className="ic" aria-hidden="true">
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {P[n]}
      </svg>
    </span>
  );
}

/* কোন ইভেন্টে কোন আইকন */
export const EVENT_ICON = { holud: "spark", biye: "heart", boubhat: "utensils" };
