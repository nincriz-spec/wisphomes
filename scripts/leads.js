// Run with: npm run leads
import { db } from "../server/db.js";

try {
  const rows = await db().execute("SELECT created_at, name, mobile, looking_for, status FROM leads ORDER BY id DESC LIMIT 50");
  if (rows.length) console.table(rows);
  else console.log("No viewing requests yet.");
} catch (err) {
  console.error("Could not read the requests:", err.message);
  process.exitCode = 1;
}
