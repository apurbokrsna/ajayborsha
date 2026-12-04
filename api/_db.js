import { neon } from "@neondatabase/serverless";

let ready = null;

export function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
  }
  return neon(process.env.DATABASE_URL);
}

/* প্রথম রিকোয়েস্টেই টেবিল/ইনডেক্স বানিয়ে নেয় */
export async function ensureSchema(sql) {
  if (!ready) {
    ready = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS blessings (
          id BIGSERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          message TEXT NOT NULL,
          coming TEXT,
          visible BOOLEAN NOT NULL DEFAULT FALSE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS blessings_visible_created_idx
        ON blessings (visible, created_at DESC)
      `;
    })().catch((err) => {
      ready = null;
      throw err;
    });
  }
  return ready;
}
