// Offline snapshot of the HUSH directory. The switcher refreshes it on open.
export const house = "https://hush-holding.vercel.app";
export const credit = "Powered by HUSH";
export const ventures = [
  {
    "id": "tfh",
    "name": "TimeForHush",
    "type": "Korean Contemporary Fashion House",
    "href": "https://time-for-hush.vercel.app",
    "image": "tfh-logo",
    "stage": "Shopify"
  },
  {
    "id": "ash",
    "name": "ASH",
    "type": "AI Couture Stylist & Live Sketcher",
    "href": "https://ash-stylist-app.vercel.app",
    "image": "ash-logo",
    "stage": "Studio"
  },
  {
    "id": "ales",
    "name": "Alës",
    "type": "Human-Centric HR & CRM Platform",
    "href": "https://people-review-studio.joa-su.chatgpt.site",
    "image": "ales-cat-prominent",
    "stage": "Workspace"
  },
  {
    "id": "ahd",
    "name": "AHD",
    "type": "AI Legal & Contract Assistant",
    "href": "https://timeforhush-invitations.joa-su.chatgpt.site/ahd/",
    "image": "ahd-logo",
    "stage": "Private preview"
  },
  {
    "id": "invitations",
    "name": "AVÉ",
    "type": "Digital Invitations & Design Studio",
    "href": "https://ave-design-studio.joa-su.chatgpt.site",
    "image": "ave-rose",
    "stage": "Private studio"
  }
];

// Approved brand masters (2026-12-19); public URLs, no private records.
export const ventureBrandAssets = {
  tfh: { logo: house + "/brand/tfh-logo.svg", icon: house + "/brand/tfh-icon.svg" },
  ash: { logo: house + "/brand/ash-logo.svg", icon: house + "/brand/ash-logo.svg" },
  invitations: { logo: house + "/brand/ave-rose.webp", icon: house + "/brand/ave-512.png" },
  ahd: { logo: house + "/brand/ahd-logo.svg", icon: house + "/brand/ahd-icon.svg", lockup: house + "/brand/ahd-lockup.svg", palette: { navy: "#21304D", gold: "#A88E65", ivory: "#FCF9F4", silver: "#C8C8C8", black: "#101010" } },
} as const;
