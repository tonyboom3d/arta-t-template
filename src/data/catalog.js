// ARTA catalog. This is the seed source for the storefront records.

export const CATEGORIES = [
  {
    name: "Oil Paints",
    slug: "oil-paint",
    group: "Colour",
    image_key: "category-oil",
    description: "Buttery, slow-drying colour milled in linseed oil for blending and impasto.",
    featured: true,
    sort_order: 1,
  },
  {
    name: "Acrylics",
    slug: "acrylics",
    group: "Colour",
    image_key: "category-acrylic",
    description: "Heavy body pigment that holds a knife mark and dries to a tough film.",
    featured: true,
    sort_order: 2,
  },
  {
    name: "Watercolours",
    slug: "watercolours",
    group: "Colour",
    image_key: "category-watercolour",
    description: "Transparent, re-wettable colour with genuine single-pigment granulation.",
    featured: true,
    sort_order: 3,
  },
  {
    name: "Gouache",
    slug: "gouache",
    group: "Colour",
    image_key: null,
    description: "Opaque, matte colour for illustration, design and studio studies.",
    featured: false,
    sort_order: 4,
  },
  {
    name: "Pastels",
    slug: "pastels",
    group: "Colour",
    image_key: null,
    description: "Soft pigment sticks for dry, direct mark-making and velvety layers.",
    featured: false,
    sort_order: 5,
  },
  {
    name: "Paper & Blocks",
    slug: "paper-surfaces",
    group: "Surfaces",
    image_key: "category-paper",
    description: "300gsm and above, sized for repeated wet washes and lifting.",
    featured: true,
    sort_order: 6,
  },
  {
    name: "Brushes",
    slug: "brushes",
    group: "Brushes & Tools",
    image_key: "category-brushes",
    description: "Sable rounds and synthetic flats with spring, point and snap.",
    featured: true,
    sort_order: 7,
  },
  {
    name: "Drawing & Illustration",
    slug: "drawing-markers",
    group: "Drawing",
    image_key: "category-drawing",
    description: "Pencils, charcoal and ink chosen for line quality and lightfastness.",
    featured: true,
    sort_order: 8,
  },
  {
    name: "Studio Supplies",
    slug: "studio-supplies",
    group: "Studio",
    image_key: null,
    description: "Grounds, primers and workshop tools that decide how the surface behaves.",
    featured: false,
    sort_order: 9,
  },
];

const sw = (name, hex, pigment, opacity, lightfastness) => ({ name, hex, pigment, opacity, lightfastness });

export const PRODUCTS = [
  {
    name: "Artists' Oil Colour — Titanium White",
    slug: "artists-oil-colour-titanium-white",
    brand: "Winsor & Newton",
    category: "oil-paint",
    category_name: "Oil Paints",
    medium: "Oil",
    type: "paint",
    techniques: ["Oil Painting"],
    levels: ["Student", "Professional"],
    price: 18.5,
    compare_at_price: null,
    badge: "bestseller",
    rating: 4.8,
    review_count: 214,
    in_stock: true,
    image_key: "p-titanium-white",
    short_description: "Dense, opaque white with the body to hold a brush mark. The anchor of every oil palette.",
    description:
      "Milled in refined linseed oil to a stiff, buttery consistency that resists levelling and keeps the texture of the brush. Titanium white carries the highest tinting strength in the range, so a small amount lifts a mixture without thinning its body.",
    sizes: [
      { label: "37 ml", price: 18.5 },
      { label: "120 ml", price: 46 },
    ],
    swatches: [
      sw("Titanium White", "#F6F4EC", "PW6", "Opaque", "I"),
      sw("Zinc White", "#FBFAF5", "PW4", "Semi-opaque", "I"),
      sw("Naples Yellow", "#EFD9A5", "PY35 + PW6", "Opaque", "I"),
      sw("Yellow Ochre", "#C99A3E", "PY43", "Opaque", "I"),
    ],
    specs: [
      { label: "Pigment", value: "PW6" },
      { label: "Opacity", value: "Opaque" },
      { label: "Lightfastness", value: "I — excellent" },
      { label: "Series", value: "1" },
      { label: "Binder", value: "Refined linseed oil" },
      { label: "Volume", value: "37 ml" },
    ],
    features: ["Stiff body holds impasto and brush texture", "Slow drying for wet-in-wet work", "Highest tinting strength in the range"],
    sort_order: 1,
  },
  {
    name: "Mussini Oil Colour — Ultramarine Deep",
    slug: "mussini-oil-colour-ultramarine-deep",
    brand: "Schmincke",
    category: "oil-paint",
    category_name: "Oil Paints",
    medium: "Oil",
    type: "paint",
    techniques: ["Oil Painting"],
    levels: ["Professional"],
    price: 32,
    compare_at_price: null,
    badge: null,
    rating: 4.9,
    review_count: 96,
    in_stock: true,
    image_key: "p-ultramarine",
    short_description: "Single-pigment ultramarine with the deep, cool violet cast painters reserve for shadows.",
    description:
      "Schmincke's Mussini range uses a resin-oil binder that keeps the pigment suspended with almost no oil separation in the tube. Ultramarine deep is ground fine enough for glazing yet strong enough to carry a sky on its own.",
    sizes: [
      { label: "35 ml", price: 32 },
      { label: "100 ml", price: 78 },
    ],
    swatches: [
      sw("Ultramarine Deep", "#2B3A8F", "PB29", "Transparent", "I"),
      sw("Cobalt Blue", "#1F5FBF", "PB28", "Semi-transparent", "I"),
      sw("Prussian Blue", "#1B3A4B", "PB27", "Transparent", "I"),
      sw("Ultramarine Violet", "#5B4B9B", "PV15", "Transparent", "I"),
    ],
    specs: [
      { label: "Pigment", value: "PB29" },
      { label: "Opacity", value: "Transparent" },
      { label: "Lightfastness", value: "I — excellent" },
      { label: "Series", value: "2" },
      { label: "Binder", value: "Resin-oil" },
      { label: "Volume", value: "35 ml" },
    ],
    features: ["Single-pigment, no hue substitution", "Glazes without going muddy", "Resin-oil binder resists skinning"],
    sort_order: 2,
  },
  {
    name: "Artist's Oil — Cadmium Red Medium",
    slug: "artists-oil-cadmium-red-medium",
    brand: "Gamblin",
    category: "oil-paint",
    category_name: "Oil Paints",
    medium: "Oil",
    type: "paint",
    techniques: ["Oil Painting"],
    levels: ["Professional"],
    price: 34.5,
    compare_at_price: 39,
    badge: "sale",
    rating: 4.9,
    review_count: 143,
    in_stock: true,
    image_key: "p-cadmium-red",
    short_description: "A true cadmium red with a warm, brick undertone and total opacity.",
    description:
      "Gamblin mills this cadmium in alkali-refined linseed oil without added driers or fillers. The result is a clean, warm red that keeps its chroma when mixed with white instead of turning chalky.",
    sizes: [
      { label: "37 ml", price: 34.5 },
      { label: "150 ml", price: 96 },
    ],
    swatches: [
      sw("Cadmium Red Medium", "#C0392B", "PR108", "Opaque", "I"),
      sw("Cadmium Red Light", "#D8452C", "PR108", "Opaque", "I"),
      sw("Alizarin Crimson", "#8E2233", "PR83", "Transparent", "II"),
      sw("Cadmium Scarlet", "#CC3A22", "PR108", "Opaque", "I"),
    ],
    specs: [
      { label: "Pigment", value: "PR108" },
      { label: "Opacity", value: "Opaque" },
      { label: "Lightfastness", value: "I — excellent" },
      { label: "Series", value: "4" },
      { label: "Binder", value: "Alkali-refined linseed oil" },
      { label: "Volume", value: "37 ml" },
    ],
    features: ["No added driers or fillers", "Keeps chroma when tinted with white", "Stiff, knife-able consistency"],
    sort_order: 3,
  },
  {
    name: "L'Aquarelle Watercolour Half Pan — French Ultramarine",
    slug: "laquarelle-watercolour-half-pan-french-ultramarine",
    brand: "Sennelier",
    category: "watercolours",
    category_name: "Watercolours",
    medium: "Watercolour",
    type: "paint",
    techniques: ["Watercolour", "Illustration"],
    levels: ["Student", "Professional"],
    price: 12.9,
    compare_at_price: null,
    badge: null,
    rating: 4.7,
    review_count: 188,
    in_stock: true,
    image_key: "p-watercolour-pan",
    short_description: "Honey-bound half pan that re-wets instantly and granulates beautifully.",
    description:
      "Sennelier's honey-based binder keeps the pan soft and immediately workable, even after months in the box. French ultramarine settles into the tooth of rough paper, which is exactly what you want for skies and shadow.",
    sizes: [
      { label: "Half pan", price: 12.9 },
      { label: "Full pan", price: 21.5 },
    ],
    swatches: [
      sw("French Ultramarine", "#2E3F9E", "PB29", "Transparent", "I"),
      sw("Cobalt Blue", "#2664B5", "PB28", "Semi-transparent", "I"),
      sw("Phthalo Blue", "#0F5C8C", "PB15", "Transparent", "I"),
      sw("Prussian Blue", "#1C3A50", "PB27", "Transparent", "I"),
    ],
    specs: [
      { label: "Pigment", value: "PB29" },
      { label: "Opacity", value: "Transparent" },
      { label: "Lightfastness", value: "I — excellent" },
      { label: "Format", value: "Half pan" },
      { label: "Binder", value: "Gum arabic with honey" },
      { label: "Granulation", value: "High" },
    ],
    features: ["Honey binder re-wets instantly", "Strong granulation on rough paper", "Fits standard metal palettes"],
    sort_order: 4,
  },
  {
    name: "Extra Fine Watercolour — Quinacridone Rose",
    slug: "extra-fine-watercolour-quinacridone-rose",
    brand: "Daniel Smith",
    category: "watercolours",
    category_name: "Watercolours",
    medium: "Watercolour",
    type: "paint",
    techniques: ["Watercolour", "Illustration"],
    levels: ["Professional"],
    price: 21,
    compare_at_price: null,
    badge: "new",
    rating: 4.9,
    review_count: 74,
    in_stock: true,
    image_key: "p-quinacridone-rose",
    short_description: "A luminous modern rose that mixes clean violets and never dulls.",
    description:
      "Quinacridone rose is the mixing rose: it carries a slight blue bias, so it moves toward violet with ultramarine and stays brilliant in thin washes. Pigment load is high, so a 15 ml tube lasts through a long series.",
    sizes: [
      { label: "15 ml", price: 21 },
      { label: "5 ml", price: 11 },
    ],
    swatches: [
      sw("Quinacridone Rose", "#B43A6B", "PV19", "Transparent", "I"),
      sw("Quinacridone Magenta", "#A3226B", "PR122", "Transparent", "I"),
      sw("Permanent Alizarin", "#8E2B3E", "PR177", "Transparent", "I"),
      sw("Carbazole Violet", "#4A2C6B", "PV23", "Transparent", "I"),
    ],
    specs: [
      { label: "Pigment", value: "PV19" },
      { label: "Opacity", value: "Transparent" },
      { label: "Lightfastness", value: "I — excellent" },
      { label: "Series", value: "3" },
      { label: "Binder", value: "Gum arabic" },
      { label: "Volume", value: "15 ml" },
    ],
    features: ["Staining, non-granulating wash", "Mixes clean violets with ultramarine", "High pigment load per millilitre"],
    sort_order: 5,
  },
  {
    name: "Heavy Body Acrylic — Cadmium Yellow Medium",
    slug: "heavy-body-acrylic-cadmium-yellow-medium",
    brand: "Liquitex",
    category: "acrylics",
    category_name: "Acrylics",
    medium: "Acrylic",
    type: "paint",
    techniques: ["Acrylic", "Mixed Media"],
    levels: ["Beginner", "Student", "Professional"],
    price: 17.8,
    compare_at_price: null,
    badge: null,
    rating: 4.6,
    review_count: 302,
    in_stock: true,
    image_key: "p-acrylic-yellow",
    short_description: "Thick enough to stand up on the brush, with a warm yellow that stays bright as it dries.",
    description:
      "Liquitex heavy body holds its shape on the canvas and keeps the tool mark of a knife or a stiff flat. Cadmium yellow medium is opaque enough to cover in one pass and warm enough to carry a whole palette.",
    sizes: [
      { label: "59 ml", price: 17.8 },
      { label: "237 ml", price: 46.5 },
    ],
    swatches: [
      sw("Cadmium Yellow Medium", "#F2B705", "PY35", "Opaque", "I"),
      sw("Cadmium Yellow Light", "#F7D117", "PY35", "Opaque", "I"),
      sw("Cadmium Orange", "#E8712B", "PO20", "Opaque", "I"),
      sw("Yellow Ochre", "#C08A34", "PY43", "Opaque", "I"),
    ],
    specs: [
      { label: "Pigment", value: "PY35" },
      { label: "Opacity", value: "Opaque" },
      { label: "Lightfastness", value: "I — excellent" },
      { label: "Series", value: "3" },
      { label: "Body", value: "Heavy body" },
      { label: "Volume", value: "59 ml" },
    ],
    features: ["Holds knife and brush marks", "Minimal colour shift on drying", "Water-resistant when cured"],
    sort_order: 6,
  },
  {
    name: "Heavy Body Acrylic — Phthalo Blue (Green Shade)",
    slug: "heavy-body-acrylic-phthalo-blue-green-shade",
    brand: "Golden",
    category: "acrylics",
    category_name: "Acrylics",
    medium: "Acrylic",
    type: "paint",
    techniques: ["Acrylic", "Mixed Media"],
    levels: ["Professional"],
    price: 19.4,
    compare_at_price: null,
    badge: null,
    rating: 4.8,
    review_count: 129,
    in_stock: true,
    image_key: "p-acrylic-phthalo",
    short_description: "Ferociously strong blue-green. A quarter of a pea tints a whole sky.",
    description:
      "Golden's heavy body uses 100% acrylic polymer emulsion with no fillers, so the film stays flexible and the colour stays saturated. Phthalo blue green shade is a tinter: start small and build.",
    sizes: [
      { label: "59 ml", price: 19.4 },
      { label: "236 ml", price: 52 },
    ],
    swatches: [
      sw("Phthalo Blue Green Shade", "#0E6E7A", "PB15:3", "Transparent", "I"),
      sw("Phthalo Green Blue Shade", "#0F5C4E", "PG7", "Transparent", "I"),
      sw("Cerulean Blue", "#2E7FB8", "PB35", "Semi-opaque", "I"),
      sw("Manganese Blue Hue", "#2A93C4", "PB15", "Transparent", "I"),
    ],
    specs: [
      { label: "Pigment", value: "PB15:3" },
      { label: "Opacity", value: "Transparent" },
      { label: "Lightfastness", value: "I — excellent" },
      { label: "Series", value: "2" },
      { label: "Body", value: "Heavy body" },
      { label: "Volume", value: "59 ml" },
    ],
    features: ["No fillers or extenders", "Extremely high tinting strength", "Flexible, non-yellowing film"],
    sort_order: 7,
  },
  {
    name: "Acryla Gouache — Primary Magenta",
    slug: "acryla-gouache-primary-magenta",
    brand: "Holbein",
    category: "gouache",
    category_name: "Gouache",
    medium: "Gouache",
    type: "paint",
    techniques: ["Illustration", "Gouache"],
    levels: ["Student", "Professional"],
    price: 9.6,
    compare_at_price: null,
    badge: null,
    rating: 4.7,
    review_count: 211,
    in_stock: true,
    image_key: "p-gouache-magenta",
    short_description: "Gouache body with an acrylic binder: matte, opaque and no longer lifting.",
    description:
      "Acryla behaves like gouache while wet and dries water-resistant, so layers stay put instead of reactivating. Primary magenta is a clean mixing red that pushes toward violet without a muddy turn.",
    sizes: [
      { label: "15 ml", price: 9.6 },
      { label: "40 ml", price: 18.4 },
    ],
    swatches: [
      sw("Primary Magenta", "#B5286B", "PR122", "Opaque", "I"),
      sw("Primary Cyan", "#1478A8", "PB15", "Opaque", "I"),
      sw("Primary Yellow", "#F2C300", "PY74", "Opaque", "I"),
      sw("Jet Black", "#1A1A1A", "PBk7", "Opaque", "I"),
    ],
    specs: [
      { label: "Pigment", value: "PR122" },
      { label: "Opacity", value: "Opaque" },
      { label: "Lightfastness", value: "I — excellent" },
      { label: "Finish", value: "Matte" },
      { label: "Binder", value: "Acrylic" },
      { label: "Volume", value: "15 ml" },
    ],
    features: ["Dries water-resistant, layers stay put", "Flat matte film for reproduction", "Works on paper, board and canvas"],
    sort_order: 8,
  },
  {
    name: "Soft Pastel Set — 20 Half Sticks",
    slug: "soft-pastel-set-20-half-sticks",
    brand: "Sennelier",
    category: "pastels",
    category_name: "Pastels",
    medium: "Pastel",
    type: "pastel",
    techniques: ["Pastels & Charcoal", "Drawing & Illustration"],
    levels: ["Student", "Professional"],
    price: 74,
    compare_at_price: 86,
    badge: "sale",
    rating: 4.8,
    review_count: 57,
    in_stock: true,
    image_key: "p-pastel-set",
    short_description: "Twenty buttery half sticks in a wooden box, from raw umber to pure cadmium.",
    description:
      "Sennelier's soft pastels carry enough binder to hold together on the stick and enough pigment to cover a sheet in one stroke. The half-stick format keeps the box compact for plein air work.",
    sizes: [{ label: "20 half sticks", price: 74 }],
    swatches: [],
    specs: [
      { label: "Sticks", value: "20" },
      { label: "Format", value: "Half sticks" },
      { label: "Binder", value: "Natural gum" },
      { label: "Lightfastness", value: "Excellent" },
      { label: "Box", value: "Wooden" },
      { label: "Weight", value: "260 g" },
    ],
    features: ["High pigment load, soft laydown", "Wooden box with foam insert", "Blends without a hard edge"],
    sort_order: 9,
  },
  {
    name: "Aquarelle Watercolour Block — 300gsm Cold Pressed",
    slug: "aquarelle-watercolour-block-cold-pressed-300gsm",
    brand: "Arches",
    category: "paper-surfaces",
    category_name: "Paper & Blocks",
    medium: "Paper",
    type: "paper",
    techniques: ["Watercolour", "Gouache"],
    levels: ["Student", "Professional"],
    price: 46.5,
    compare_at_price: null,
    badge: "bestseller",
    rating: 4.9,
    review_count: 341,
    in_stock: true,
    image_key: "p-watercolour-block",
    short_description: "100% cotton, gelatin sized, gummed on four edges. The reference watercolour block.",
    description:
      "Arches is mould-made from 100% cotton and sized with gelatin through the sheet rather than on the surface, so it takes repeated lifting and scrubbing. The block is gummed on four sides, which keeps the sheet flat without stretching.",
    sizes: [
      { label: "20 × 26 cm · 20 sheets", price: 46.5 },
      { label: "26 × 36 cm · 20 sheets", price: 68 },
      { label: "31 × 41 cm · 20 sheets", price: 92 },
    ],
    swatches: [],
    specs: [
      { label: "Weight", value: "300 gsm" },
      { label: "Surface", value: "Cold pressed" },
      { label: "Fibre", value: "100% cotton" },
      { label: "Sizing", value: "Gelatin, internal" },
      { label: "Sheets", value: "20" },
      { label: "Binding", value: "Gummed block" },
    ],
    features: ["Survives lifting and scrubbing", "Gummed edges keep the sheet flat", "Mould-made, four deckled edges"],
    sort_order: 10,
  },
  {
    name: "Artistico Watercolour Block — 300gsm Hot Pressed",
    slug: "artistico-watercolour-block-hot-pressed-300gsm",
    brand: "Fabriano",
    category: "paper-surfaces",
    category_name: "Paper & Blocks",
    medium: "Paper",
    type: "paper",
    techniques: ["Watercolour", "Illustration"],
    levels: ["Professional"],
    price: 52,
    compare_at_price: null,
    badge: null,
    rating: 4.8,
    review_count: 118,
    in_stock: true,
    image_key: "p-artistico-block",
    short_description: "A smooth cotton surface for fine detail, pen work and controlled washes.",
    description:
      "Hot pressed Artistico has almost no tooth, which keeps fine line and drybrush detail crisp. It is 100% cotton and internally sized, so thin washes stay where you put them.",
    sizes: [
      { label: "23 × 31 cm · 20 sheets", price: 52 },
      { label: "30 × 40 cm · 20 sheets", price: 74 },
    ],
    swatches: [],
    specs: [
      { label: "Weight", value: "300 gsm" },
      { label: "Surface", value: "Hot pressed" },
      { label: "Fibre", value: "100% cotton" },
      { label: "Sizing", value: "Internal" },
      { label: "Sheets", value: "20" },
      { label: "Binding", value: "Gummed block" },
    ],
    features: ["Smooth surface for fine detail", "Takes pen and ink without feathering", "Internally sized cotton"],
    sort_order: 11,
  },
  {
    name: "Artists' Canvas — 40 × 50 cm, Medium Grain",
    slug: "artists-canvas-40x50-medium-grain",
    brand: "Winsor & Newton",
    category: "paper-surfaces",
    category_name: "Paper & Blocks",
    medium: "Canvas",
    type: "canvas",
    techniques: ["Oil Painting", "Acrylic"],
    levels: ["Beginner", "Student", "Professional"],
    price: 24,
    compare_at_price: null,
    badge: null,
    rating: 4.5,
    review_count: 163,
    in_stock: true,
    image_key: "p-canvas",
    short_description: "Triple-primed cotton on kiln-dried pine, taut and ready to paint.",
    description:
      "A universal-primed cotton canvas that accepts both oil and acrylic without an extra ground. The stretcher bars are kiln-dried pine with bevelled inner edges, so the canvas clears the wood when you press into it.",
    sizes: [
      { label: "40 × 50 cm", price: 24 },
      { label: "50 × 70 cm", price: 36 },
      { label: "60 × 80 cm", price: 48 },
    ],
    swatches: [],
    specs: [
      { label: "Priming", value: "Triple, universal" },
      { label: "Weave", value: "Medium grain cotton" },
      { label: "Depth", value: "18 mm" },
      { label: "Stretcher", value: "Kiln-dried pine" },
      { label: "Wedges", value: "Included" },
      { label: "Works with", value: "Oil and acrylic" },
    ],
    features: ["Ready to paint, no extra ground", "Bevelled stretcher bars", "Includes tightening wedges"],
    sort_order: 12,
  },
  {
    name: "Maestro Kolinsky Sable Round — No. 8",
    slug: "maestro-kolinsky-sable-round-no-8",
    brand: "Da Vinci",
    category: "brushes",
    category_name: "Brushes",
    medium: "Brushes",
    type: "brush",
    techniques: ["Watercolour", "Oil Painting"],
    levels: ["Professional"],
    price: 58,
    compare_at_price: null,
    badge: null,
    rating: 4.9,
    review_count: 87,
    in_stock: true,
    image_key: "p-kolinsky-brush",
    short_description: "A true kolinsky round with a needle point and a belly that holds a full wash.",
    description:
      "Hand-shaped kolinsky sable in a seamless gold ferrule on a lacquered handle. The point returns after every stroke and the belly carries enough water for a wash without reloading.",
    sizes: [
      { label: "No. 4", price: 34 },
      { label: "No. 6", price: 46 },
      { label: "No. 8", price: 58 },
      { label: "No. 10", price: 72 },
    ],
    swatches: [],
    specs: [
      { label: "Hair", value: "Kolinsky sable" },
      { label: "Shape", value: "Round" },
      { label: "Size", value: "No. 8" },
      { label: "Ferrule", value: "Seamless brass, gold plated" },
      { label: "Handle", value: "Lacquered hardwood, short" },
      { label: "Use", value: "Watercolour, oil, gouache" },
    ],
    features: ["Needle point recovers after each stroke", "Large belly for full washes", "Seamless ferrule, no snagging"],
    sort_order: 13,
  },
  {
    name: "Catalyst Polytip Bristle Flat — No. 12",
    slug: "catalyst-polytip-bristle-flat-no-12",
    brand: "Princeton",
    category: "brushes",
    category_name: "Brushes",
    medium: "Brushes",
    type: "brush",
    techniques: ["Acrylic", "Oil Painting"],
    levels: ["Student", "Professional"],
    price: 16.4,
    compare_at_price: null,
    badge: null,
    rating: 4.6,
    review_count: 94,
    in_stock: true,
    image_key: "p-catalyst-brush",
    short_description: "Synthetic bristle that keeps the snap of a hog brush but holds its shape in water.",
    description:
      "Each filament is tipped individually, so the brush keeps a crisp edge for blocking in and a firm spring for scumbling. It survives acrylic sessions that would splay a natural bristle.",
    sizes: [
      { label: "No. 8", price: 12.8 },
      { label: "No. 12", price: 16.4 },
      { label: "No. 16", price: 21 },
    ],
    swatches: [],
    specs: [
      { label: "Filament", value: "Polytip synthetic" },
      { label: "Shape", value: "Flat" },
      { label: "Size", value: "No. 12" },
      { label: "Ferrule", value: "Nickel-plated brass" },
      { label: "Handle", value: "Matte black birch" },
      { label: "Use", value: "Acrylic, oil" },
    ],
    features: ["Individually tipped filaments", "Firm snap for scumbling", "Withstands repeated washing"],
    sort_order: 14,
  },
  {
    name: "Luminance 6901 Coloured Pencil Set — 12",
    slug: "luminance-6901-coloured-pencil-set-12",
    brand: "Caran d'Ache",
    category: "drawing-markers",
    category_name: "Drawing & Illustration",
    medium: "Drawing",
    type: "pencil",
    techniques: ["Drawing & Illustration", "Illustration"],
    levels: ["Professional"],
    price: 68,
    compare_at_price: null,
    badge: "new",
    rating: 4.9,
    review_count: 66,
    in_stock: true,
    image_key: "p-luminance-set",
    short_description: "Twelve lightfast pencils with a creamy core that layers without a waxy bloom.",
    description:
      "Luminance uses a 4 mm core with the highest lightfastness rating in Caran d'Ache's range. The lead is soft enough to blend and burnish, and hard enough to keep a sharp point for fine work.",
    sizes: [{ label: "Set of 12", price: 68 }],
    swatches: [],
    specs: [
      { label: "Pencils", value: "12" },
      { label: "Core", value: "4 mm, oil-based" },
      { label: "Lightfastness", value: "Blue Wool 7–8" },
      { label: "Wood", value: "California cedar" },
      { label: "Case", value: "Metal tin" },
      { label: "Made in", value: "Switzerland" },
    ],
    features: ["Highest lightfastness rating in the range", "Layers and burnishes without bloom", "Metal tin for studio storage"],
    sort_order: 15,
  },
  {
    name: "Gioconda Charcoal Drawing Set",
    slug: "gioconda-charcoal-drawing-set",
    brand: "Koh-I-Noor",
    category: "drawing-markers",
    category_name: "Drawing & Illustration",
    medium: "Drawing",
    type: "charcoal",
    techniques: ["Drawing & Illustration", "Pastels & Charcoal"],
    levels: ["Beginner", "Student", "Professional"],
    price: 21.5,
    compare_at_price: null,
    badge: null,
    rating: 4.5,
    review_count: 152,
    in_stock: true,
    image_key: "p-charcoal-set",
    short_description: "Willow, compressed and pencil charcoal with a kneaded eraser, in one tin.",
    description:
      "A complete charcoal kit for studies: soft willow for tone, compressed sticks for darks that hold, and a sharpened charcoal pencil for line. The kneaded eraser lifts without damaging the tooth.",
    sizes: [{ label: "Set of 12 pieces", price: 21.5 }],
    swatches: [],
    specs: [
      { label: "Contents", value: "Willow, compressed, pencil, eraser" },
      { label: "Pieces", value: "12" },
      { label: "Charcoal", value: "Natural willow + compressed" },
      { label: "Case", value: "Metal tin" },
      { label: "Grading", value: "Soft to hard" },
      { label: "Made in", value: "Czech Republic" },
    ],
    features: ["Soft willow through to hard compressed", "Kneaded eraser included", "Pencil for controlled line"],
    sort_order: 16,
  },
  {
    name: "Oil Painting Ground — Gesso, 500 ml",
    slug: "oil-painting-ground-gesso-500ml",
    brand: "Gamblin",
    category: "studio-supplies",
    category_name: "Studio Supplies",
    medium: "Studio",
    type: "medium",
    techniques: ["Oil Painting", "Acrylic"],
    levels: ["Student", "Professional"],
    price: 27,
    compare_at_price: null,
    badge: null,
    rating: 4.8,
    review_count: 104,
    in_stock: true,
    image_key: "p-gesso",
    short_description: "A flexible, toothy ground that grips oil paint without soaking the canvas.",
    description:
      "Gamblin's gesso is thick enough to sand to a glass-smooth panel or stipple for tooth. It dries to a flexible film that will not crack when the support moves, and seals the weave in two coats.",
    sizes: [
      { label: "500 ml", price: 27 },
      { label: "1 L", price: 44 },
    ],
    swatches: [],
    specs: [
      { label: "Volume", value: "500 ml" },
      { label: "Base", value: "Acrylic polymer" },
      { label: "Finish", value: "Matte, sandable" },
      { label: "Coats", value: "2 for full sealing" },
      { label: "Use", value: "Canvas, panel, board" },
      { label: "Dry time", value: "30–45 minutes" },
    ],
    features: ["Sands to a smooth panel", "Flexible, non-cracking film", "Seals canvas weave in two coats"],
    sort_order: 17,
  },
  {
    name: "Lino Cutting Tool Set — 6 Cutters",
    slug: "lino-cutting-tool-set-6-cutters",
    brand: "Essdee",
    category: "studio-supplies",
    category_name: "Studio Supplies",
    medium: "Printmaking",
    type: "printmaking",
    techniques: ["Printmaking & Linocut"],
    levels: ["Beginner", "Student"],
    price: 34,
    compare_at_price: null,
    badge: null,
    rating: 4.4,
    review_count: 71,
    in_stock: true,
    image_key: "p-lino-set",
    short_description: "Six interchangeable cutters in a hardwood handle, plus a linoleum block to start on.",
    description:
      "A safe, dependable carving set for relief printing: V-gouges, U-gouges and a flat chisel that lock into one handle with a twist collar. The block is grey lino with a fine surface that takes both water-based and oil inks.",
    sizes: [{ label: "Set of 6 + block", price: 34 }],
    swatches: [],
    specs: [
      { label: "Cutters", value: "6 interchangeable" },
      { label: "Handle", value: "Lacquered hardwood" },
      { label: "Block", value: "Grey lino, 10 × 15 cm" },
      { label: "Blades", value: "V, U and flat profiles" },
      { label: "Lock", value: "Twist collar" },
      { label: "Case", value: "Fabric roll" },
    ],
    features: ["Six profiles for line and clearing", "Twist-lock collar holds the blade firm", "Starter lino block included"],
    sort_order: 18,
  },
  {
    name: "Calligraphy Ink Set — Three Colours",
    slug: "calligraphy-ink-set-three-colours",
    brand: "Winsor & Newton",
    category: "drawing-markers",
    category_name: "Drawing & Illustration",
    medium: "Ink",
    type: "ink",
    techniques: ["Calligraphy", "Illustration"],
    levels: ["Beginner", "Student", "Professional"],
    price: 29.5,
    compare_at_price: null,
    badge: null,
    rating: 4.7,
    review_count: 83,
    in_stock: false,
    image_key: "p-calligraphy-ink",
    short_description: "Free-flowing ink in black, sepia and crimson that keeps a crisp nib edge.",
    description:
      "Formulated for dip pens and brush: low enough viscosity to feed a fine nib, high enough pigment load to stay opaque on the stroke. All three colours are water-resistant once dry.",
    sizes: [{ label: "3 × 30 ml", price: 29.5 }],
    swatches: [
      sw("Black Ink", "#121212", "PBk7", "Opaque", "I"),
      sw("Sepia Ink", "#5A3A24", "PBr7", "Semi-opaque", "I"),
      sw("Crimson Ink", "#A31E30", "PR57", "Semi-opaque", "II"),
    ],
    specs: [
      { label: "Bottles", value: "3" },
      { label: "Volume", value: "30 ml each" },
      { label: "Base", value: "Shellac" },
      { label: "Water resistance", value: "Yes, when dry" },
      { label: "Use", value: "Dip pen, brush, ruling pen" },
      { label: "Colours", value: "Black, sepia, crimson" },
    ],
    features: ["Feeds a fine nib without skipping", "Water-resistant once dry", "Three working colours"],
    sort_order: 19,
  },
];

export const JOURNAL = [
  {
    title: "How to Choose Watercolour Paper by Weight & Texture",
    slug: "choosing-watercolour-paper",
    category: "Technique",
    read_time: "8 min read",
    author: "ARTA Studio",
    image_key: "journal-paper",
    excerpt:
      "Weight decides how much water the sheet survives. Texture decides how the pigment sits. Here is how to read both before you buy.",
    content: `## Weight is a water budget

A 190gsm sheet is fine for drybrush and light washes. The moment you flood the surface, it cockles and the wash pools where you did not want it. 300gsm holds a wet-in-wet passage without stretching, and 640gsm barely moves at all.

If you work flat and wet, buy 300gsm or above and tape the sheet down. If you work upright, weight matters even more, because gravity is pulling the water down the page.

## Texture is a decision about edges

- **Rough** breaks a wash into speckle and grain. Best for landscape and loose, expressive work.
- **Cold pressed** is the middle ground: enough tooth to hold granulation, smooth enough for detail.
- **Hot pressed** has almost no tooth, so line stays crisp and washes sit flat. Illustration and botanical work live here.

## Cotton or wood pulp

Cotton is stronger, more absorbent and far more forgiving of lifting and scrubbing. Wood pulp paper is cheaper and fine for studies, but it yellows and it will not take repeated correction.

## Sizing, the invisible variable

Internal sizing means the sheet is treated through its thickness. Surface sizing sits on top. Internal sizing takes abuse; surface sizing gives a slightly more brilliant first wash. For a block you intend to scrub, choose internal.

## The test worth doing

Cut a scrap, wet it fully, and let it dry. If it cockles badly and the colour has gone patchy, that sheet is for studies only. If it dries flat with the wash intact, it belongs on the easel.`,
    sort_order: 1,
  },
  {
    title: "The Complete Guide to Canvas Preparation & Gesso",
    slug: "canvas-preparation-gesso",
    category: "Studio Practice",
    read_time: "11 min read",
    author: "ARTA Studio",
    image_key: "journal-canvas",
    excerpt:
      "Oil will rot raw cotton and acrylic will sink into it. A proper ground is not optional, and it takes less time than most painters think.",
    content: `## Why the ground exists

Raw cotton and linen are absorbent and, for oil, chemically hostile. The ground separates paint from fibre, gives the paint something to grip, and controls how much oil the support steals from the first layer.

## Two coats, opposite directions

Apply the first coat with a broad flat, working it into the weave. Let it dry, sand lightly with 240 grit, then apply the second coat at right angles to the first. Two coats seal a medium-grain cotton; a coarse weave may need three.

## Sanding is where the quality comes from

Sand between coats, not after the last one. A sanded ground has a slight tooth that grips paint; an unsanded ground is a plastic sheet that lets the first layer slide.

## Absorbent, semi-absorbent, sealed

- **Absorbent:** one thin coat. The paint sinks slightly and dries matte. Good for studies.
- **Semi-absorbent:** two coats, lightly sanded. The default for most oil work.
- **Sealed:** three coats, sanded smooth. Paint sits on the surface and stays open longer, which suits glazing.

## Panels versus canvas

Canvas flexes, so the ground must flex with it. Panels do not move, which means you can sand the ground to glass and paint with almost no texture under you. If your work is detailed, a panel with three coats will do more for you than a heavier canvas.

## The one mistake to avoid

Do not paint oil into a ground that is still tacky. Acrylic gesso needs a full cure, not just a dry touch. Overnight is usually enough; a humid studio needs longer.`,
    sort_order: 2,
  },
  {
    title: "Synthetic vs Natural Hair Brushes Compared",
    slug: "synthetic-vs-natural-brushes",
    category: "Tools",
    read_time: "6 min read",
    author: "ARTA Studio",
    image_key: "journal-brushes",
    excerpt:
      "Kolinsky sable is still the best point in watercolour. It is also no longer the only sensible choice. A working comparison.",
    content: `## Point and snap

Natural sable tapers to a needle and recovers its shape immediately after a stroke. The best synthetics now taper almost as well, but they tend to hold a slight curl if they dry in the wrong position.

## Water and pigment retention

Sable holds more water per millimetre of belly. That matters for washes and for long continuous strokes. Synthetic filament releases water faster, which is actually an advantage when you want a dry, controlled edge.

## Durability

Synthetic wins outright in acrylic. Acrylic polymer dries inside the ferrule and ruins natural hair; a synthetic will take a hundred sessions if you rinse it properly. In oil, natural bristle and sable still carry heavier paint better.

## Cost and ethics

A good kolinsky round costs as much as a small set of synthetics. If you are painting daily in watercolour and the point is the whole craft, buy one good sable and keep it for detail. Fill the rest of the roll with synthetics.

## What to buy first

1. One round with a reliable point, size 6 to 8.
2. One flat for blocking in, synthetic.
3. One large wash brush, whatever the fibre, as long as the ferrule is seamless.

Three brushes, chosen well, will take you further than twelve chosen quickly.`,
    sort_order: 3,
  },
];

export const BRANDS = [
  "Winsor & Newton",
  "Schmincke",
  "Sennelier",
  "Gamblin",
  "Daniel Smith",
  "Arches",
  "Fabriano",
  "Da Vinci",
  "Caran d'Ache",
  "Golden",
];

export const TECHNIQUES = [
  { label: "Oil Painting", medium: "Oil", hex: "#8E2233", note: "Slow, blendable, luminous" },
  { label: "Watercolour", medium: "Watercolour", hex: "#2E3F9E", note: "Transparent and unforgiving" },
  { label: "Acrylic", medium: "Acrylic", hex: "#0E6E7A", note: "Fast, tough, flexible" },
  { label: "Drawing & Illustration", type: "pencil", hex: "#3A3A3A", note: "Line before everything" },
  { label: "Printmaking & Linocut", type: "printmaking", hex: "#4B4F3A", note: "Carve, ink, press" },
  { label: "Calligraphy", type: "ink", hex: "#A31E30", note: "Pressure and rhythm" },
  { label: "Pastels & Charcoal", type: "pastel", hex: "#6B5B8E", note: "Pigment, dry and direct" },
];

export const LEVELS = ["Beginner", "Student", "Professional"];

export const MEDIUMS = ["Oil", "Acrylic", "Watercolour", "Gouache", "Pastel"];

export const PRICE_BANDS = [
  { label: "Under $20", min: 0, max: 20 },
  { label: "$20 – $40", min: 20, max: 40 },
  { label: "$40 – $70", min: 40, max: 70 },
  { label: "$70 and above", min: 70, max: 100000 },
];

export const BRAND_OPTIONS = [...new Set(PRODUCTS.map((p) => p.brand))].sort();

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];