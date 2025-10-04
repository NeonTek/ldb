"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [leagues, setLeagues] = useState([]);
  const [name, setName] = useState("");
  const [teamName, setTeamName] = useState("");
  const [teams, setTeams] = useState([]);
  const [legs, setLegs] = useState(1);

  useEffect(() => {
    fetch("/api/leagues")
      .then((res) => res.json())
      .then(setLeagues);
  }, []);

  async function createLeague() {
    await fetch("/api/leagues", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, teams, legs }),
    });
    location.reload();
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">League System</h1>

      {/* Create League Form */}
      <div className="mb-8 border p-4 rounded">
        <input
          type="text"
          placeholder="League Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 mr-2"
        />

        <input
          type="text"
          placeholder="Add Team"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          className="border p-2 mr-2"
        />
        <button
          onClick={() => {
            setTeams([...teams, teamName]);
            setTeamName("");
          }}
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          Add Team
        </button>

        <div className="mt-2">
          <strong>Teams:</strong> {teams.join(", ")}
        </div>

        <div className="mt-2">
          <label>Number of Legs:</label>
          <input
            type="number"
            value={legs}
            onChange={(e) => setLegs(Number(e.target.value))}
            className="border p-1 ml-2 w-16"
            min="1"
          />
        </div>

        <button
          onClick={createLeague}
          className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
        >
          Create League
        </button>
      </div>

      {/* List Leagues */}
      <ul>
        {leagues.map((league) => (
          <li key={league._id} className="mb-4">
            <h2 className="font-semibold">{league.name}</h2>
            <p>Teams: {league.teams.map((t) => t.name).join(", ")}</p>
            <p>Fixtures:</p>
            <ul className="ml-4 list-disc">
              {league.fixtures.map((f, idx) => (
                <li key={idx}>
                  {f.home} vs {f.away}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </main>
  );
}
