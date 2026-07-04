export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: string;
  description: string;
  details: string[];
  imageId: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "ceramic-vase-01",
    name: "Stoneware Vessel",
    tagline: "Wheel-thrown, ash-glazed",
    price: 148,
    category: "Ceramics",
    description:
      "Each vessel is thrown by hand on a kick wheel and fired twice in a wood-and-gas kiln. The ash glaze pools into unexpected depth — no two pieces emerge identical. Holds dried stems beautifully; food-safe for water.",
    details: ["H 28 cm × Ø 14 cm", "Stoneware clay body", "Ash + iron oxide glaze", "Food & water safe", "Hand wash recommended"],
    imageId: "photo-1565193566173-7a0ee3dbe261",
    featured: true,
  },
  {
    id: "wool-throw-02",
    name: "Merino Field Throw",
    tagline: "Hand-loomed, undyed fleece",
    price: 210,
    category: "Textiles",
    description:
      "Woven on a floor loom from single-origin Merino fleece sourced from a family farm in New Zealand. The natural lanolin is retained so the throw softens with every wash. A lifetime object, not a season's trend.",
    details: ["150 × 200 cm", "100% undyed Merino wool", "Plain weave with fringed ends", "Hand or gentle machine wash cold", "Dry flat in shade"],
    imageId: "photo-1558618666-fcd25c85cd64",
    featured: true,
  },
  {
    id: "oak-tray-03",
    name: "White Oak Serving Tray",
    tagline: "Coopered, hand-finished",
    price: 95,
    category: "Wood",
    description:
      "Milled from a single board of American white oak, the tray is shaped with a spokeshave and finished with raw linseed oil. Grain direction was chosen for maximum figure. The low rim keeps things contained without obscuring what's on it.",
    details: ["38 × 24 × 4 cm", "American white oak", "Raw linseed oil finish", "Not dishwasher safe", "Re-oil annually"],
    imageId: "photo-1606760227091-3dd870d97f1d",
    featured: true,
  },
  {
    id: "linen-cushion-04",
    name: "Belgian Linen Cushion",
    tagline: "Stone-washed, pre-shrunk",
    price: 76,
    category: "Textiles",
    description:
      "Cut and sewn from heavyweight Belgian linen that has been stone-washed for a lived-in texture from day one. The cover closes with a hidden zip so the face stays clean. Naturally anti-bacterial and temperature-regulating.",
    details: ["50 × 50 cm cover only", "100% Belgian linen, 230 gsm", "Stone-washed finish", "Machine wash 40°C", "Insert sold separately"],
    imageId: "photo-1555041469-a586c61ea9bc",
    featured: false,
  },
  {
    id: "beeswax-candle-05",
    name: "Beeswax Column Candle",
    tagline: "Pure filtered beeswax, cotton wick",
    price: 38,
    category: "Lighting",
    description:
      "Poured from unbleached beeswax filtered by a small apiary in the Loire Valley. The honey scent is wholly natural — nothing added. Burns cleanly and long; expect 40+ hours from a single column. The warm amber glow is impossible to replicate in paraffin.",
    details: ["H 20 cm × Ø 7 cm", "100% filtered beeswax", "Unbleached cotton wick", "Approx. 40 hr burn time", "Trim wick to 5 mm before each use"],
    imageId: "photo-1602607053840-ad4614736c61",
    featured: false,
  },
  {
    id: "leather-journal-06",
    name: "Vegetable-Tanned Journal",
    tagline: "Full-grain leather, sewn binding",
    price: 124,
    category: "Paper",
    description:
      "Bound in full-grain vegetable-tanned leather from a tannery in Córdoba that has operated since 1776. The pages are Fabriano 90 gsm ivory laid paper, sewn in Coptic stitch so the book opens completely flat. It will outlast your handwriting.",
    details: ["A5 (148 × 210 mm)", "Full-grain VT leather cover", "Fabriano 90 gsm ivory, 240 pages", "Coptic-stitch sewn binding", "Opens 180° flat"],
    imageId: "photo-1544816155-12df9643f363",
    featured: false,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
