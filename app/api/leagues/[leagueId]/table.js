import db from "../../../../lib/mongoose";
import Team from "../../../../models/Team";
import Match from "../../../../models/Match";

export default async function handler(req, res) {
  await db;
  const { leagueId } = req.query;
  const teams = await Team.find({ league: leagueId }).lean();
  const matches = await Match.find({ league: leagueId, played: true }).lean();
  const table = {};
  teams.forEach((t) => {
    table[t._id] = {
      teamId: t._id,
      name: t.name,
      played: 0,
      won: 0,
      draw: 0,
      lost: 0,
      gf: 0,
      ga: 0,
      gd: 0,
      points: 0,
    };
  });
  matches.forEach((m) => {
    const home = table[m.home.toString()];
    const away = table[m.away.toString()];
    if (!home || !away) return;
    const hg = m.result.homeGoals;
    const ag = m.result.awayGoals;
    home.played++;
    away.played++;
    home.gf += hg;
    home.ga += ag;
    home.gd = home.gf - home.ga;
    away.gf += ag;
    away.ga += hg;
    away.gd = away.gf - away.ga;
    if (hg > ag) {
      home.won++;
      away.lost++;
      home.points += 3;
    } else if (hg < ag) {
      away.won++;
      home.lost++;
      away.points += 3;
    } else {
      home.draw++;
      away.draw++;
      home.points++;
      away.points++;
    }
  });
  const rows = Object.values(table).sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.gd !== a.gd) return b.gd - a.gd;
    return b.gf - a.gf;
  });
  res.json(rows);
}
