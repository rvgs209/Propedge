"use client";
import { analyzePatterns } from "../lib/patternEngine";
import { useState, useEffect } from "react";
 
  export default function Home() {

  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("overview");
const [americanOdds, setAmericanOdds] =
  useState("-150");
  const [players, setPlayers] = useState<any[]>([]);
  const [gameLogs, setGameLogs] = useState<any[]>([]);
  const [h2hData, setH2hData] = useState<any>(null);
const [selectedProp, setSelectedProp] =
  useState("Hits");
  useEffect(() => {
    fetch("http://127.0.0.1:8000/players")
      .then((res) => res.json())
      .then((data) => {
        console.log("PLAYERS:", data);
        setPlayers(data);
      })
      .catch((err) =>
        console.error("FETCH ERROR:", err)
      );
  }, []);

  const player =
    players.find((p) =>
      p.name
        .toLowerCase()
        .includes(search.toLowerCase())
    ) || players[0];

  const selectedPlayerId = player?.id;

  useEffect(() => {
    if (!selectedPlayerId) return;

    fetch(
      `http://127.0.0.1:8000/player/${selectedPlayerId}/gamelogs`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("GAMELOGS:", data);
        setGameLogs(data);
      })
      .catch((err) => console.error(err));
  }, [selectedPlayerId]);

  useEffect(() => {
    if (!selectedPlayerId) return;

    fetch(
      `http://127.0.0.1:8000/player/${selectedPlayerId}/h2h`
    )
      .then((res) => res.json())
      .then((data) => {
        setH2hData(data);
      })
      .catch((err) => console.error(err));
  }, [selectedPlayerId]);

  const hitGames = gameLogs.filter(
    (game) => game.hits > 0
  ).length;

  const last5Games = gameLogs.slice(-5);
  const last10Games = gameLogs.slice(-10);
  const last20Games = gameLogs.slice(-20);
  const last30Games = gameLogs.slice(-30);

  const calculateHitRate = (games: any[]) => {

  const hits = games.filter(
    (game) => game.hits > 0
  ).length;

  return Math.round(
    (hits / games.length) * 100
  );
};
<div className="bg-slate-700 p-4 rounded">
  <div className="text-xl font-bold mb-2">
    Prop Type
  </div>

  <select
    value={selectedProp}
    onChange={(e) =>
      setSelectedProp(e.target.value)
    }
    className="p-2 text-black rounded"
  >
    <option>Hits</option>
    <option>Runs</option>
    <option>RBI</option>
    <option>Home Runs</option>
    <option>Strikeouts</option>
  </select>
</div>
const last5Rate =
  calculateHitRate(last5Games);

const last10Rate =
  calculateHitRate(last10Games);

const last20Rate =
  calculateHitRate(last20Games);

const last30Rate =
  calculateHitRate(last30Games);
  const homeGames = gameLogs.filter(
  (game) => game.homeAway === "home"
);
const statField =
  selectedProp === "Hits"
    ? "hits"
    : selectedProp === "Runs"
    ? "runs"
    : selectedProp === "RBI"
    ? "rbi"
    : selectedProp === "Home Runs"
    ? "homeRuns"
    : "strikeOuts";
const last10PropGames =
  gameLogs.slice(-10);

const propHits =
  last10PropGames.filter(
    (game) => game[statField] > 0
  ).length;

const projectedProbability =
  last10PropGames.length > 0
    ? Math.round(
        (propHits /
          last10PropGames.length) *
          100
      )
    : 0;

const odds =
  Number(americanOdds);

let sportsbookProbability = 0;

if (odds < 0) {
  sportsbookProbability =
    Math.round(
      (
        Math.abs(odds) /
        (Math.abs(odds) + 100)
      ) * 100
    );
} else {
  sportsbookProbability =
    Math.round(
      (
        100 /
        (odds + 100)
      ) * 100
    );
}

const edge =
  projectedProbability -
  sportsbookProbability;
const awayGames = gameLogs.filter(
  (game) => game.homeAway === "away"
);

const homeRate =
  calculateHitRate(homeGames);

const awayRate =
  calculateHitRate(awayGames);

const homeAwayEdge =
  homeRate - awayRate;
const hitRate =
  gameLogs.length > 0
    ? Math.round((hitGames / gameLogs.length) * 100) 
    : 0;
if (!player) {
  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      Loading...
    </main>
  );
}
const patterns =
  analyzePatterns(gameLogs);
  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-5xl font-bold mb-2">
        PropEdge AI
      </h1>

      <p className="text-slate-400 mb-8">
        Sports Betting Research Platform
      </p>

      <input
        type="text"
        placeholder="Search Player..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-xl p-4 rounded-lg text-black"
      />

      <div className="mt-8 bg-slate-800 p-6 rounded-lg">
        <h2 className="text-3xl font-bold">
          {player.name}
        </h2>

        <p className="text-slate-400 mb-6">
          {player.team}
        </p>

        <div className="flex gap-3 mb-6 flex-wrap">
          <button onClick={() => setTab("overview")}>
            Overview
          </button>

          <button onClick={() => setTab("trends")}>
            Trends
          </button>

          <button onClick={() => setTab("h2h")}>
            Head-to-Head
          </button>

          <button onClick={() => setTab("edges")}>
            Edges
          </button>

          <button onClick={() => setTab("patterns")}>
            Patterns
          </button>
        </div>

        {tab === "overview" && (
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-700 p-4 rounded">
  <div>Last 5</div>

  <div className="text-3xl font-bold">
    {last5Rate}%
  </div>
</div>

            <div className="bg-slate-700 p-4 rounded">
              Last 10: {last10Rate}%
            </div>

            <div className="bg-slate-700 p-4 rounded">
              Last 20: {last20Rate}%
            </div>

            <div className="bg-slate-700 p-4 rounded">
              Last 30:{last30Rate}%
            </div>
          </div>
        )}
<div className="bg-green-700 p-4 rounded mt-6 mb-6">
  <div className="text-lg">
    Last 5 Hit Rate
  </div>

  <div className="text-4xl font-bold">
    {hitRate}%
  </div>
</div>
<div className="bg-purple-700 p-4 rounded mt-4 mb-6">
  <div className="text-xl font-bold mb-2">
    Pattern Engine
  </div>

  <div>
    Bounce Back Rate:
    {" "}
    {patterns.bounceBack.rate}%
  </div>

  <div>
    Opportunities:
    {" "}
    {patterns.bounceBack.opportunities}
  </div>

  <div>
    Successes:
    {" "}
    {patterns.bounceBack.successes}
  </div>
</div>
<div className="mt-8">
  <h3 className="text-xl font-bold mb-4">
    Recent Games
  </h3>
  {gameLogs.map((game, index) => (
    <div
      key={index}
      className="bg-slate-700 p-3 rounded mb-2"
    >
      {game.date} — {game.hits} Hits
    </div>
  ))}
</div>
<div className="bg-purple-700 p-4 rounded mt-4 mb-6">
  <div className="text-lg">
    Pattern Engine
  </div>

  <div>
    Opportunities:
    {" "}
    {patterns.bounceBack.opportunities}
  </div>
<div className="bg-red-700 p-4 rounded mt-4 mb-6">
  <div className="text-xl font-bold mb-2">
    Double Slump Detector
  </div>
<div className="bg-yellow-700 p-4 rounded mt-4 mb-6">
  <div className="text-xl font-bold mb-2">
    Streak Engine
  </div>
alternating: 
  <div>
    Current Hit Streak:
    {" "}
    {patterns.streaks.currentHitStreak}
  </div>

  <div>
    Current Miss Streak:
    {" "}
    {patterns.streaks.currentMissStreak}
  </div>
</div>
  <div>
    Opportunities:
    {" "}
    {patterns.doubleSlump.opportunities}
  </div>

  <div>
    Hit Rate:
    {" "}
    {patterns.doubleSlump.rate}%
  </div>

  <div>
    Average Next Game Hits:
    {" "}
    {patterns.doubleSlump.averageHits}
  </div>
</div>
  <div>
    Successes:
    {" "}
    {patterns.bounceBack.successes}
  </div>
<div className="bg-cyan-700 p-4 rounded mt-4 mb-6">
  <div className="text-xl font-bold mb-2">
    Alternating Detector
  </div>

  <div>
    Alternations:
    {" "}
    {patterns.alternating.alternations}
  </div>

  <div>
    Comparisons:
    {" "}
    {patterns.alternating.comparisons}
  </div>

  <div className="text-3xl font-bold">
    {patterns.alternating.confidence}%
  </div>
</div>
  <div className="text-3xl font-bold">
    {patterns.bounceBack.rate}%
  </div>
</div>
<div className="bg-indigo-700 p-4 rounded mt-4 mb-6">
  <div className="text-xl font-bold mb-2">
    Home / Away Split
  </div>

  <div>
    Home Rate:
    {" "}
    {homeRate}%
  </div>

  <div>
    Away Rate:
    {" "}
    {awayRate}%
  </div>

  <div className="text-2xl font-bold mt-2">
    Edge:
    {" "}
    {homeAwayEdge > 0 ? "+" : ""}
    {homeAwayEdge}%
  </div>
</div>
        {tab === "trends" && (
          <div className="space-y-3">
            <div>Home Hit Rate: {player.homeRate}</div>
            <div>Away Hit Rate: {player.awayRate}</div>
            <div>
              After Bad Game → Next Game Success:
              {" "}
              {player.bounceBack}
            </div>
          </div>
        )}

        {tab === "h2h" && h2hData && (
  <div className="space-y-4">

    <div className="bg-slate-700 p-4 rounded">
      <div className="text-2xl font-bold">
        vs {h2hData.pitcher}
      </div>
    </div>

    <div className="bg-slate-700 p-4 rounded">
      At Bats: {h2hData.atBats}
    </div>

    <div className="bg-slate-700 p-4 rounded">
      Hits: {h2hData.hits}
    </div>

    <div className="bg-slate-700 p-4 rounded">
      Home Runs: {h2hData.homeRuns}
    </div>

    <div className="bg-slate-700 p-4 rounded">
      Strikeouts: {h2hData.strikeouts}
    </div>

    <div className="bg-green-700 p-4 rounded">
      Batting Average:
      {" "}
      {h2hData.average}
    </div>

  </div>
)}
{tab === "edges" && (
  <div className="space-y-4">

    <div className="bg-slate-700 p-4 rounded">
      <div className="text-xl font-bold mb-2">
        Prop Type
      </div>

      <select
        value={selectedProp}
        onChange={(e) =>
          setSelectedProp(e.target.value)
        }
        className="p-2 text-black rounded"
      >
        <option>Hits</option>
        <option>Runs</option>
        <option>RBI</option>
        <option>Home Runs</option>
        <option>Strikeouts</option>
      </select>
    </div>

    <div className="bg-blue-700 p-4 rounded">
      <div className="text-xl font-bold">
        Selected Prop
      </div>

      <div className="text-3xl">
        {selectedProp}
      </div>
    </div>

    <div className="bg-slate-700 p-4 rounded">
      <div className="text-xl font-bold mb-2">
        American Odds
      </div>

      <input
        type="text"
        value={americanOdds}
        onChange={(e) =>
          setAmericanOdds(e.target.value)
        }
        className="p-2 text-black rounded"
      />
    </div>

    <div className="bg-slate-700 p-4 rounded">
      <div className="text-xl font-bold">
        Projection
      </div>

      <div className="text-3xl">
        {projectedProbability}%
      </div>
    </div>

    <div className="bg-slate-700 p-4 rounded">
      <div className="text-xl font-bold">
        Sportsbook Probability
      </div>

      <div className="text-3xl">
        {sportsbookProbability}%
      </div>
    </div>

    <div className="bg-green-700 p-4 rounded">
      <div className="text-xl font-bold">
        Edge
      </div>

      <div className="text-5xl font-bold">
        {edge > 0 ? "+" : ""}
        {edge}%
      </div>
    </div>

  </div>
)}
        {tab === "patterns" && (
  <div className="space-y-4">
    <div className="bg-slate-700 p-4 rounded">
  <div className="text-xl font-bold mb-2">
    Prop Type
  </div>

  <select
    value={selectedProp}
    onChange={(e) =>
      setSelectedProp(e.target.value)
    }
    className="p-2 text-black rounded"
  >
    <option>Hits</option>
    <option>Runs</option>
    <option>RBI</option>
    <option>Home Runs</option>
    <option>Strikeouts</option>
  </select>
</div>

<div className="bg-blue-700 p-4 rounded">
  <div className="text-xl font-bold">
    Selected Prop
  </div>

  <div className="text-3xl">
    {selectedProp}
  </div>
</div>

<div className="bg-slate-700 p-4 rounded">
  <div className="text-xl font-bold mb-2">
    American Odds
  </div>

  <input
    type="text"
    value={americanOdds}
    onChange={(e) =>
      setAmericanOdds(e.target.value)
    }
    className="p-2 text-black rounded"
  />
</div>

<div className="bg-blue-700 p-4 rounded">
  <div className="text-xl font-bold">
    Selected Prop
  </div>

  <div className="text-3xl">
    {selectedProp}
  </div>
</div>
    <div className="bg-purple-700 p-4 rounded">
      <div className="text-xl font-bold mb-2">
        Bounce Back Detector
      </div>
<div className="bg-green-700 p-6 rounded">
  <div className="text-3xl font-bold mb-2">
    🔥 Top Pattern
  </div>

  <div className="text-xl">
    {patterns.topPattern.name}
  </div>

  <div className="text-4xl font-bold mt-2">
    {patterns.topPattern.confidence}%
  </div>
</div>
      <div>
        Opportunities:
        {" "}
        {patterns.bounceBack.opportunities}
      </div>

      <div>
        Successes:
        {" "}
        {patterns.bounceBack.successes}
      </div>

      <div className="text-2xl font-bold">
        {patterns.bounceBack.rate}%
      </div>
    </div>

    <div className="bg-red-700 p-4 rounded">
      <div className="text-xl font-bold mb-2">
        Double Slump Detector
      </div>

      <div>
        Opportunities:
        {" "}
        {patterns.doubleSlump.opportunities}
      </div>

      <div>
        Hit Rate:
        {" "}
        {patterns.doubleSlump.rate}%
      </div>

      <div>
        Average Next Game Hits:
        {" "}
        {patterns.doubleSlump.averageHits}
      </div>
    </div>

    <div className="bg-yellow-700 p-4 rounded">
      <div className="text-xl font-bold mb-2">
        Streak Engine
      </div>

      <div>
        Current Hit Streak:
        {" "}
        {patterns.streaks.currentHitStreak}
      </div>

      <div>
        Current Miss Streak:
        {" "}
        {patterns.streaks.currentMissStreak}
      </div>
    </div>

    <div className="bg-cyan-700 p-4 rounded">
      <div className="text-xl font-bold mb-2">
        Alternating Detector
      </div>

      <div>
        Alternations:
        {" "}
        {patterns.alternating.alternations}
      </div>

      <div>
        Comparisons:
        {" "}
        {patterns.alternating.comparisons}
      </div>

      <div className="text-2xl font-bold">
        {patterns.alternating.confidence}%
      </div>
    </div>

  </div>
)}
      </div>
    </main>
  );
}
