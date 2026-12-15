// Run with: npm run db:setup
// Safe to run again. It never deletes or changes existing data.
import { db, databaseName, isConfigured } from "../server/db.js";
import { TABLES, INSERT, STARTERS } from "../db/schema.js";

const name = databaseName();
try {
  if (!isConfigured()) throw new Error("Fill in TIDB_HOST, TIDB_USER and TIDB_PASSWORD in .env.local first.");
  if (!/^\w+$/.test(name)) throw new Error("TIDB_DATABASE can only use letters, numbers and underscores.");

  await db("information_schema").execute(`CREATE DATABASE IF NOT EXISTS \`${name}\``);
  console.log(`Connected to TiDB. Database "${name}" is ready.`);

  const conn = db();
  for (const sql of TABLES) await conn.execute(sql);
  const [{ total }] = await conn.execute("SELECT COUNT(*) AS total FROM properties");
  if (Number(total) === 0) for (const row of STARTERS) await conn.execute(INSERT, row);
  console.log(`Tables are ready. ${Number(total) || STARTERS.length} properties saved.`);
  console.log("Next: npm run dev");
} catch (err) {
  console.error("Setup failed:", err.message);
  process.exitCode = 1;
}
