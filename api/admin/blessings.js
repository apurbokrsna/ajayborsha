import { getSql, ensureSchema } from "../_db.js";
import { readJson, send } from "../_utils.js";

function authorized(req) {
  const key = process.env.ADMIN_KEY;
  if (!key) return false;
  const given = req.headers["x-admin-key"];
  return typeof given === "string" && given === key;
}

export default async function handler(req, res) {
  if (!process.env.ADMIN_KEY) {
    return send(res, 500, { error: "ADMIN_KEY সেট করা নেই" });
  }
  if (!authorized(req)) {
    return send(res, 401, { error: "ভুল অ্যাডমিন কী" });
  }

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
        SELECT id, name, message, coming, visible, created_at
        FROM blessings
        ORDER BY created_at DESC
        LIMIT 500
      `;
      return send(res, 200, rows);
    }

    if (req.method === "PATCH") {
      const body = await readJson(req);
      const id = Number(body.id);
      const visible = Boolean(body.visible);

      if (!Number.isInteger(id) || id <= 0) {
        return send(res, 400, { error: "ভুল আইডি" });
      }

      const rows = await sql`
        UPDATE blessings
        SET visible = ${visible}
        WHERE id = ${id}
        RETURNING id, visible
      `;
      if (!rows.length) return send(res, 404, { error: "আশীর্বাদটা পাওয়া যায়নি" });
      return send(res, 200, { ok: true, ...rows[0] });
    }

    return send(res, 405, { error: "Method not allowed" });
  } catch (err) {
    console.error("admin blessings API:", err);
    return send(res, 500, { error: "ডাটাবেসে সমস্যা হয়েছে" });
  }
}
