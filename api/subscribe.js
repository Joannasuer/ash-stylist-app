// Disabled until explicit marketing consent and a verified subscription flow exist.
export default function handler(req, res) {
  return res.status(410).json({ error: "Subscriptions are closed" });
}
