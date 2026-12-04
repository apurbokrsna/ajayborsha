/* বাংলা সংখ্যা: 12 -> ১২ */
export function toBn(n) {
  return String(n).replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);
}
