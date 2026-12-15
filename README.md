# Wisp Homes

Real estate homepage in React (Vite) with a TiDB Cloud database. It includes two designs.

## Setup

1. Run `npm install`.
2. Run `cp .env.example .env.local`.
3. In TiDB Cloud, open your instance and click **Connect**. Copy the host, username and password into `.env.local`.
4. Run `npm run db:setup` to create the database, tables and starter listings.
5. Run `npm run dev` and open port 5173.

This needs a MySQL-compatible TiDB Cloud Starter or Essential instance.

## Editing listings

In the TiDB Cloud **SQL Editor**:

```sql
USE wisp_homes;

SELECT * FROM properties;

UPDATE properties SET price = 7000000 WHERE id = 1;

INSERT INTO properties (name, location, type, deal, price, beds, baths, sqm, photo_url)
VALUES ('Family Home', 'Laoag City', 'House & Lot', 'sale', 5500000, 3, 2, 180, '/images/family-home.jpg');

DELETE FROM properties WHERE id = 5;
```

- `type`: House & Lot, Lot or Condo
- `deal`: sale or rent (for rent, `price` is monthly)
- `location`: use a name from `LOCATIONS` in `src/config.js`

## Viewing requests

Run `npm run leads`, or run `SELECT * FROM leads;` in the SQL Editor.

## Designs and details

- `?design=a` is green and gold, `?design=b` is navy and terracotta. Set the default in `src/config.js`.
- Name, address, mobile, email and social links: `src/config.js`
- Photos: `public/images`

## Going live on Cloudflare

1. Push to GitHub. In Cloudflare, open **Workers & Pages**, choose **Create application**, then **GitHub**, and pick this repo.
2. Name it `wisp-homes` (it must match `name` in `wrangler.jsonc`). Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
3. After the first deploy, open **Settings** > **Variables and Secrets** and add `TIDB_HOST`, `TIDB_USER` and `TIDB_PASSWORD`, each with the type **Secret**. Then press **Deploy**.

GitHub Pages will not work, because the site needs a server for the database.
