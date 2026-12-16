// Full-resolution photos from Unsplash, free for commercial use under the Unsplash License.
// The browser downloads the size that fits the screen, so they stay sharp without being slow.
const IDS = {
  hero: "1757356657991-c3fd6e2e812e",          // house with pools at dusk, Michael Brown
  evening: "1505843513577-22bb7d21e455",       // lit-up house, Daniel Barnes
  interior: "1564078516393-cf04bd966897",      // living room, Roberto Nickson
  houses: "1613977257363-707ba9348227",        // white villa, John Fornander
  rentals: "1758565811272-e79917ca0adc",       // dining room with a view, Caroline Badran
  lots: "1715067738852-ee3475b8e1ab",          // windmills and mountains, Kristhea Mhae Saldo
  // The starter listings
  "/images/two-storey.jpg": "1591474200742-8e512e6f98f8",      // Naomi Ellsworth
  "/images/private-pool.jpg": "1512917774080-9991f1c4c750",    // Frames For Your Heart
  "/images/hero-pool.jpg": "1512917774080-9991f1c4c750",
  "/images/garden-bungalow.jpg": "1628744448839-a475cc0e90c3", // Zac Gudakov
  "/images/villa.jpg": "1613490493576-7fde63acd811",           // Avi Werde
  "/images/corner-house.jpg": "1580587771525-78b9dba3b914",    // Yaroslav Alekseenko
};
const WIDTHS = [480, 800, 1200, 1800, 2600];
const link = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

// src can be a name from the list above, or the address of your own photo.
export function Photo({ src, alt, sizes = "100vw", eager = false, ...rest }) {
  const id = IDS[src];
  return (
    <img
      {...rest}
      src={id ? link(id, 1200) : src}
      srcSet={id ? WIDTHS.map((w) => `${link(id, w)} ${w}w`).join(", ") : undefined}
      sizes={id ? sizes : undefined}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
