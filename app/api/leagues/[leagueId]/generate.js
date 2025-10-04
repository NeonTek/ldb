import db from "../../../../lib/mongoose";
import League from "../../../../models/League";
import Team from "../../../../models/Team";
import Match from "../../../../models/Match";
import { roundRobinFixtures } from "../../../../lib/fixtures";

export default async function handler(req, res) {
  await db;
  const { leagueId } = req.query;
  const legs = parseInt(req.query.legs || "2", 10);
  const league = await League.findById(leagueId);
  if (!league) return res.status(404).json({ error: "league not found" });
  const teams = await Team.find({ league: league._id }).lean();
  const teamIds = teams.map((t) => t._id.toString());
  await Match.deleteMany({ league: league._id });
  const rounds = roundRobinFixtures(teamIds);
  const created = [];
  for (const pairs of rounds) {
    for (const p of pairs) {
      const m = new Match({
        league: league._id,
        home: p[0],
        away: p[1],
        leg: 1,
      });
      await m.save();
      created.push(m);
    }
  }
  if (legs >= 2) {
    for (const pairs of rounds) {
      for (const p of pairs) {
        const m = new Match({
          league: league._id,
          home: p[1],
          away: p[0],
          leg: 2,
        });
        await m.save();
        created.push(m);
      }
    }
  }
  res.json({ createdCount: created.length });
}
