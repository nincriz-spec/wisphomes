export const TABLES = [
  `CREATE TABLE IF NOT EXISTS properties (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(160) NOT NULL,
    location VARCHAR(80) NOT NULL,
    type VARCHAR(40) NOT NULL DEFAULT 'House & Lot',
    deal VARCHAR(10) NOT NULL DEFAULT 'sale',
    price DECIMAL(14,2) NOT NULL,
    beds INT,
    baths INT,
    sqm DECIMAL(10,2),
    garage INT,
    photo_url VARCHAR(500),
    sort_order INT NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS leads (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    name VARCHAR(120) NOT NULL,
    mobile VARCHAR(30) NOT NULL,
    looking_for VARCHAR(300) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'new'
  )`,
];

export const INSERT = `INSERT INTO properties (name, location, deal, price, beds, baths, sqm, garage, photo_url, sort_order)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

// Starter listings, added only if the table is empty.
export const STARTERS = [
  ["Modern 2-Storey House", "Laoag City", "sale", 6500000, 4, 3, 220, null, "/images/two-storey.jpg", 1],
  ["House with Private Pool", "Paoay", "sale", 9800000, 5, 4, 310, null, "/images/private-pool.jpg", 2],
  ["Garden Bungalow", "Batac City", "rent", 25000, 3, 2, 150, null, "/images/garden-bungalow.jpg", 3],
  ["Modern Villa with Pool", "San Nicolas", "sale", 12500000, 5, 4, 350, 2, "/images/villa.jpg", 4],
  ["Corner House with Pool", "Batac City", "sale", 7900000, 4, 3, null, null, "/images/corner-house.jpg", 5],
];
