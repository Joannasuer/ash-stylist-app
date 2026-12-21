// Retired experimental endpoint. Use the bounded server-side stylist.
export default function handler(req, res) {
  return res.status(410).json({ error: "Use /api/chat" });
}
