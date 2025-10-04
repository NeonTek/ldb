import db from "../../../../lib/mongoose";
import Match from "../../../../models/Match";

export default async function handler(req, res) {
  await db;
  const { matchId } = req.query;
  if (req.method === "POST") {
    const { homeGoals, awayGoals } = req.body;
    const match = await Match.findById(matchId);
    if (!match) return res.status(404).json({ error: "match not found" });
    match.played = true;
    match.result = {
      homeGoals: parseInt(homeGoals, 10),
      awayGoals: parseInt(awayGoals, 10),
    };
    await match.save();
    return res.json(match);
  }
  res.status(405).end();
}
