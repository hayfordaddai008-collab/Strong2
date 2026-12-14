export default async function handler(req, res) {
  const path = req.query.path || "matches";
  const token = req.headers["x-auth-token"];
  if (!token) return res.status(401).json({ error: "No key" });
  const r = await fetch("https://api.football-data.org/v4/" + path, {
    headers: { "X-Auth-Token": token }
  });
  const data = await r.json();
  res.status(r.status).json(data);
}
