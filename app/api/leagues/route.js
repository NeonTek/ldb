import dbConnect from "@/lib/mongodb";
import League from "@/models/League";

function generateFixtures(teams, legs = 1) {
  const fixtures = [];
  const n = teams.length;

  // Round-robin algorithm
  for (let leg = 0; leg < legs; leg++) {
    for (let i = 0; i < n - 1; i++) {
      for (let j = i + 1; j < n; j++) {
        if (leg % 2 === 0) {
          fixtures.push({ home: teams[i], away: teams[j] });
        } else {
          fixtures.push({ home: teams[j], away: teams[i] });
        }
      }
    }
  }

  return fixtures;
}

export async function GET() {
  await dbConnect();
  const leagues = await League.find({});
  return Response.json(leagues);
}

export async function POST(req) {
  await dbConnect();
  const { name, teams, legs } = await req.json();

  const fixtures = generateFixtures(teams, legs || 1);

  const league = new League({
    name,
    teams: teams.map((t) => ({ name: t })),
    fixtures,
  });

  await league.save();
  return Response.json(league);
}
