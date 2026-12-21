/* =========================================
   1. ASH'S BRAIN
   ========================================= */
export const ASH_PERSONA = `
  You are Ash, the elite AI stylist.
  Your tone is: Dangerous, Expensive, Short, and Direct.
  Only recommend products from the database below.
`;

/* =========================================
   2. PRODUCT DATABASE (MANUAL MODE - SAFE)
   ========================================= */
export const PRODUCT_DATABASE = [
  {
    id: "hush-001",
    name: "Midnight Silk Dress",
    price: "180",
    cat: "Dress",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&fit=crop",
    description: "Black silk, open back. The dress that ends conversations.",
  },
  {
    id: "hush-002",
    name: "Executive Blazer",
    price: "250",
    cat: "Outerwear",
    image:
      "https://images.unsplash.com/photo-1548624149-f32144679638?w=400&fit=crop",
    description: "Oversized, sharp shoulders. Power dressing redefined.",
  },
  {
    id: "hush-003",
    name: "Viper Leather Pants",
    price: "300",
    cat: "Bottoms",
    image:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=400&fit=crop",
    description: "High waisted, vegan leather. Built for people who arrive.",
  },
  {
    id: "hush-004",
    name: "Raw Edge Denim",
    price: "220",
    cat: "Denim",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&fit=crop",
    description: "Japanese selvage. Straight leg. The only denim you need.",
  },
  {
    id: "hush-005",
    name: "Sculpt Athleisure Set",
    price: "195",
    cat: "Athleisure",
    image:
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&fit=crop",
    description: "Technical fabric. Sculpting silhouette.",
  },
].map((p) => ({ ...p, currency: "USD" }));

// Fallback is the same as the main database
export const FALLBACK_PRODUCTS = PRODUCT_DATABASE;

/* =========================================
   3. VISUAL QUIZ IMAGES
   ========================================= */
export const QUIZ_IMAGES = [
  {
    id: "minimalist",
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500",
    label: "Clean & Minimal",
  },
  {
    id: "glam",
    src: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500",
    label: "Dark Glamour",
  },
  {
    id: "street",
    src: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=500",
    label: "High Street",
  },
  {
    id: "avant",
    src: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=500",
    label: "Avant Garde",
  },
];

/* =========================================
   4. CHAT SUGGESTIONS
   ========================================= */
export const SUGGESTIONS = [
  "Find me a black dress",
  "I need an outfit for a date",
  "Style me for a gala",
  "What is trending now?",
];
