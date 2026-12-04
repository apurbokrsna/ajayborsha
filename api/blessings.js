import { getSql, ensureSchema } from "./_db.js";
import { readJson, send } from "./_utils.js";

export default async function handler(req, res) {
  let sql;
  try {
    sql = getSql();
  } catch {
    return send(res, 500, { error: "DATABASE_URL সেট করা নেই" });
  }

  try {
    await ensureSchema(sql);

    if (req.method === "GET") {
      const rows = await sql`
        SELECT id, name, message, coming, created_at
        FROM blessings
        WHERE visible = TRUE
        ORDER BY created_at DESC
        LIMIT 200
      `;
      return send(res, 200, rows);
    }

    if (req.method === "POST") {
      const body = await readJson(req);
      const name = String(body.name || "").trim().slice(0, 80);
      const message = String(body.message || "").trim().slice(0, 1000);
      const coming = String(body.coming || "").trim().slice(0, 40);

      if (!name || !message) {
        return send(res, 400, { error: "নাম আর আশীর্বাদ — দুটোই লিখতে হবে" });
      }

      const rows = await sql`
        INSERT INTO blessings (name, message, coming, visible)
        VALUES (${name}, ${message}, ${coming}, FALSE)
        RETURNING id
      `;
      return send(res, 201, {
        ok: true,
        id: rows[0]?.id ?? null,
        message: "আশীর্বাদ পাঠানো হয়েছে — অনুমোদনের পর সাইটে দেখা যাবে।",
      });
    }

    return send(res, 405, { error: "Method not allowed" });
  } catch (err) {
    console.error("blessings API:", err);
    return send(res, 500, { error: "ডাটাবেসে সমস্যা হয়েছে" });
  }
}
