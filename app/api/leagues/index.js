import db from "../../../lib/mongoose";
import League from "../../../models/League";

export default async function handler(req, res) {
  await db;
  if (req.method === "POST") {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "name required" });
    const league = new League({ name });
    await league.save();
    return res.json(league);
  }
  if (req.method === "GET") {
    const leagues = await League.find().lean();
    return res.json(leagues);
  }
  res.status(405).end();
}
