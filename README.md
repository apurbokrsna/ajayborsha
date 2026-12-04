# অজয় ও বর্ষা — বাঙালি বিয়ের ওয়েবসাইট

বাংলায় লেখা, ছবি-প্রধান বিয়ের আমন্ত্রণ — ১২–১৪ ডিসেম্বর ২০২৬।
আধুনিক কিন্তু অলংকারহীন (unslop): বড় বাংলা টাইপ, লাল-ক্রিম রং, সত্যিকারের ছবি।

## চালানো

```bash
npm install
npm run dev
```

## ✏️ কোথায় বদলাবে (সব `src/content.js`-এ)

| কী | কোথায় |
|---|---|
| বর-বউয়ের নাম / ডাকনাম | `SITE.groom`, `SITE.bride` |
| বিয়ের তারিখ / কাউন্টডাউন | `SITE.weddingDate` (`2026-12-13T00:00:00` — তারিখ ধরেই গোনা হয়) |
| ভেন্যু | `SITE.venueMain`, `SITE.venueAddress` |
| অনুষ্ঠানের নাম ও তারিখ | `EVENTS` |
| বিয়ের পরের মজার পরিস্থিতি | `POST_WEDDING` |
| পরিবারের নাম | `FAMILY` |
| মেনু | `MENU_TEASER` |

## 📷 ছবি

| ফাইল | কোথায় |
|---|---|
| `public/images/bride_groom.jpg` | **ফিচার ইমেজ** — হিরোর পুরো স্ক্রিন + গ্যালারি |
| `public/images/weds.jpg` | বিয়ে ইভেন্ট (সিঁদুরদান) + গ্যালারি |
| `public/images/gaye_holud.png` | গায়ে হলুদ + গ্যালারি |
| `public/images/bou_bhat.png` | বৌভাত + খাবার + গ্যালারি |
| `public/images/boss.png` | গ্যালারি |
| `public/images/paisa.png` | গ্যালারি |
| `public/images/gallery-couple-1.jpg` | গ্যালারি — গ্রামের বাড়ির পাশে |
| `public/images/gallery-couple-2.jpg` | গ্যালারি — আকাশের নিচে |
| `public/images/gallery-couple-3.jpg` | গ্যালারি — গোলাপি ওড়নায় |

নতুন ছবি রাখার জায়গা:

```
public/images/gallery-1.jpg … gallery-6.jpg
public/images/permission.png   → বিয়ের পরে: অনুমতি পত্রের ছবি
```

`permission.png` নামে ছবি রাখলেই সেকশনে অটো বসে যাবে —
না থাকলে প্লেসহোল্ডার দেখাবে।
`src/content.js`-এর `POST_WEDDING` / `PERMIT`-এ লেখা বদলানো যায়।
মূল `/images/` ফোল্ডার অক্ষত; সাইট `/public/images/` সার্ভ করে।

## 🌼 আশীর্বাদ + Neon database

আশীর্বাদ এখন **Neon Postgres**-এ জমা হয়। নতুন আশীর্বাদ **ডিফল্টে লুকানো** থাকে;
অ্যাডমিন পেজ থেকে টগল করলে সাইটের দেয়ালে দেখা যায়।

**১. Neon**
- [neon.tech](https://neon.tech)-এ প্রজেক্ট খুলে connection string নাও
- প্রজেক্টের `.env` ফাইল বানাও (`.env.example` দেখো):

```
DATABASE_URL=postgresql://...?sslmode=require
ADMIN_KEY=লম্বা-একটা-গোপন-পাসকি
```

**২. লোকালে চালাও**

```bash
npm run dev
```

- প্রথম API রিকোয়েস্টেই `blessings` টেবিল অটো তৈরি হয় (`db/schema.sql`-ও রাখা আছে)
- দেয়ালে শুধু `visible = true` আশীর্বাদ দেখাবে
- অ্যাডমিন: `http://localhost:5173/admin.html` → `ADMIN_KEY` দিয়ে লগইন
  - **টগল** — সাইটে দেখানো/লুকানো
  - **সম্পাদনা** — নাম, আশীর্বাদ ও কোন দিন আসছেন
  - **মুছো** — কনফার্ম করার পর সম্পূর্ণ ডিলিট

**৩. ডিপ্লয় (Vercel)**

- Vercel-এ ডিপ্লয় করলে `api/` ফোল্ডারের ফাংশনগুলো অটো ডিপ্লয় হয়
- Vercel Project Settings → Environment Variables-এ `DATABASE_URL` ও `ADMIN_KEY` যোগ করো
- অন্য স্ট্যাটিক হোস্টে (`Netlify`, GitHub Pages) `/api` চলবে না — সেক্ষেত্রে আলাদা নোড সার্ভার লাগবে

**Vercel Analytics + Speed Insights**

- `@vercel/analytics` ও `@vercel/speed-insights` ইনস্টল করা আছে; `<Analytics />` ও `<SpeedInsights />` রুটে বসানো
- Vercel Project → **Analytics** ট্যাব থেকে **Web Analytics** ও **Speed Insights** চালু করো
- লোকাল ডেভে কিছু পাঠায় না; শুধু Vercel-এ ডিপ্লয় হলে ডেটা আসে

**API রুট**

| রুট | কাজ |
|---|---|
| `GET /api/blessings` | শুধু প্রকাশিত আশীর্বাদ |
| `POST /api/blessings` | নতুন আশীর্বাদ (লুকানো অবস্থায়) |
| `GET /api/admin/blessings` | সব আশীর্বাদ (`x-admin-key` লাগে) |
| `PATCH /api/admin/blessings` | `{ id, visible }` টগল |
| `PUT /api/admin/blessings` | `{ id, name, message, coming }` সম্পাদনা |
| `DELETE /api/admin/blessings?id=…` | আশীর্বাদ ডিলিট |

## সেকশন

ফুল-ব্লিড হিরো → কাউন্টডাউন (আলাদা লাল ব্যান্ড) → পরিবার → অনুষ্ঠান (গাঢ় ব্যান্ড) → বিয়ে ১০১ → ছবি (এজ-টু-এজ, লাইটবক্স) → খাওয়া + ঠিকানা (ফুল-ব্লিড ছবি) → বিয়ের পরে (ছবি-ভিত্তিক মজার পরিস্থিতি) → আশীর্বাদ → ফুটার

আশীর্বাদ Neon-এ জমা হয়; নতুনগুলো ডিফল্টে লুকানো থাকে, অ্যাডমিন থেকে প্রকাশ করা হয়।

## আর্কিটেকচার

```
src/
  App.jsx               — শুধু কম্পোজিশন
  content.js            — সব লেখা/তারিখ/ছবি
  icons.jsx             — হাতে-বাছা SVG আইকন
  utils.js              — বাংলা সংখ্যা
  hooks/useCountdown.js — লাইভ কাউন্টডাউন
  components/
    Hero.jsx            — ফুল-ব্লিড ছবি, ছবির ওপরে নাম-তারিখ
    Countdown.jsx       — আলাদা লাল ব্যান্ডে লাইভ কাউন্টডাউন
    SectionHead.jsx     — সাধারণ শিরোনাম + ভূমিকা
    Family / Events / Biye101
    Gallery.jsx         — এজ-টু-এজ গ্রিড
    Lightbox.jsx        — ছবি বড় দেখা (←/→/Esc)
    Venue.jsx           — ফুল-ব্লিড ভোজের ছবি + মেনু + ঠিকানা কার্ড
    PostWedding.jsx     — বিয়ের পরের ছয়টা মজার পরিস্থিতি
    Blessings.jsx       — Neon-এ আশীর্বাদ পাঠানো + প্রকাশিত দেয়াল
    Footer.jsx
    Reveal.jsx          — স্ক্রলে হালকা ভেসে ওঠা

api/
  blessings.js          — GET (প্রকাশিত) / POST (নতুন, লুকানো)
  admin/blessings.js    — অ্যাডমিন লিস্ট + টগল
  _db.js, _utils.js     — Neon client + helpers

public/admin.html       — অ্যাডমিন প্যানেল (আনলিংকড)
db/schema.sql           — রেফারেন্স স্কিমা
.env.example            — DATABASE_URL / ADMIN_KEY
```

লেআউট: সিনেমাটিক — ফুল-ব্লিড ছবি, ছবির ওপরে টাইপ, গাঢ় সেকশন-ব্যান্ড। কোনো হেডার/নেভ নেই।

মোশন (সব `styles.css`-এ): হিরোতে ধীর কেন-বার্নস জুম, সেকশনে ফোকাস-পুল (blur + rise),
ছবিতে ১.৫ সেকেন্ডের জুম-ইন, ভোজের ছবিতে আম্বিয়েন্ট জুম — `prefers-reduced-motion` মানা হয়।

টাইপ (সেলফ-হোস্টেড, `public/fonts/`): **Li Ador Noirrit** — পুরো সাইট, ৪০০/৬০০/৭০০
(Lipighor Font Foundry · Nurul Alom Ador)
