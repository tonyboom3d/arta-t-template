// Store navigation. Every entry resolves to a real, filtered catalog view.
export const MEGA_GROUPS = [
  {
    label: "Colour",
    search: { type: "paint" },
    promo: { image_key: "category-oil", title: "Oil, water, acrylic", text: "Single tubes to full studio ranges, milled for working painters." },
    columns: [
      {
        title: "By medium",
        links: [
          { label: "Oil Colour", search: { medium: "Oil" } },
          { label: "Acrylic Colour", search: { medium: "Acrylic" } },
          { label: "Watercolour", search: { medium: "Watercolour" } },
          { label: "Gouache", search: { medium: "Gouache" } },
          { label: "Soft Pastels", search: { medium: "Pastel" } },
        ],
      },
      {
        title: "Shop colour",
        links: [
          { label: "All paints", search: { type: "paint" } },
          { label: "New arrivals", search: { sort: "newest" } },
          { label: "Special offers", search: { offers: "1" } },
          { label: "Sets & boxes", search: { q: "set" } },
        ],
      },
    ],
  },
  {
    label: "Surfaces",
    search: { type: "paper" },
    promo: { image_key: "category-paper", title: "300gsm and up", text: "Blocks and pads chosen for the way pigment sits on the tooth." },
    columns: [
      {
        title: "Paper & blocks",
        links: [
          { label: "Watercolour paper", search: { type: "paper" } },
          { label: "Cold pressed", search: { type: "paper", q: "cold pressed" } },
          { label: "Hot pressed", search: { type: "paper", q: "hot pressed" } },
        ],
      },
      {
        title: "Canvas & panels",
        links: [
          { label: "Stretched canvas", search: { type: "canvas" } },
          { label: "All surfaces", search: { category: "paper-surfaces" } },
          { label: "Studio supplies", search: { type: "medium" } },
        ],
      },
    ],
  },
  {
    label: "Brushes & Tools",
    search: { type: "brush" },
    promo: { image_key: "category-brushes", title: "Hair, snap, point", text: "Sable rounds and synthetic flats tested in the studio, not the catalogue." },
    columns: [
      {
        title: "Brushes",
        links: [
          { label: "All brushes", search: { type: "brush" } },
          { label: "Rounds", search: { type: "brush", q: "round" } },
          { label: "Flats", search: { type: "brush", q: "flat" } },
        ],
      },
      {
        title: "Care & tools",
        links: [
          { label: "Gesso & primers", search: { type: "medium" } },
          { label: "Sets & boxes", search: { q: "set" } },
          { label: "Special offers", search: { offers: "1" } },
        ],
      },
    ],
  },
  {
    label: "Drawing",
    search: { type: "pencil" },
    promo: { image_key: "category-drawing", title: "Line before paint", text: "Graphite, coloured pencil and charcoal with honest lightfastness." },
    columns: [
      {
        title: "By material",
        links: [
          { label: "Coloured pencils", search: { type: "pencil" } },
          { label: "Charcoal", search: { type: "charcoal" } },
          { label: "Calligraphy ink", search: { type: "ink" } },
        ],
      },
      {
        title: "Shop drawing",
        links: [
          { label: "All drawing", search: { category: "drawing-markers" } },
          { label: "Sets & boxes", search: { q: "set" } },
          { label: "New arrivals", search: { sort: "newest" } },
        ],
      },
    ],
  },
  {
    label: "Studio",
    search: { type: "medium" },
    promo: { image_key: "category-paper", title: "Ground first", text: "Primers, gesso and carving tools that decide how everything above behaves." },
    columns: [
      {
        title: "Preparation",
        links: [
          { label: "Gesso & primers", search: { type: "medium" } },
          { label: "Printmaking", search: { type: "printmaking" } },
          { label: "All studio", search: { category: "studio-supplies" } },
        ],
      },
      {
        title: "Ready to work",
        links: [
          { label: "Bestsellers", search: { sort: "featured" } },
          { label: "Special offers", search: { offers: "1" } },
          { label: "Everything", search: {} },
        ],
      },
    ],
  },
];

export const NAV_LINKS = [
  { label: "Techniques", to: "/", hash: "techniques" },
  { label: "Brands", to: "/", hash: "brands" },
  { label: "Gifts & Sets", to: "/shop", search: { q: "set" } },
  { label: "New", to: "/shop", search: { sort: "newest" } },
  { label: "Offers", to: "/shop", search: { offers: "1" } },
];