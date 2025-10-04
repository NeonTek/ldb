export function roundRobinFixtures(teamIds) {
  const n = teamIds.length;
  if (n < 2) return [];
  const teams = teamIds.slice();
  const hasBye = n % 2 === 1;
  if (hasBye) teams.push(null);
  const m = teams.length;
  const rounds = [];
  for (let round = 0; round < m - 1; round++) {
    const pairs = [];
    for (let i = 0; i < m / 2; i++) {
      const t1 = teams[i];
      const t2 = teams[m - 1 - i];
      if (t1 !== null && t2 !== null) pairs.push([t1, t2]);
    }
    teams.splice(1, 0, teams.pop());
    rounds.push(pairs);
  }
  return rounds;
}
