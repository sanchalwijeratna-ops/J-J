
import React, { useState, useEffect } from 'react';

export default function App() {
  const [judges, setJudges] = useState(() => JSON.parse(localStorage.getItem('judges')) || ['Judge 1']);
  const [competitors, setCompetitors] = useState(() => JSON.parse(localStorage.getItem('competitors')) || ['Competitor 1']);
  const [criteria, setCriteria] = useState(() => JSON.parse(localStorage.getItem('criteria')) || ['Skill', 'Presentation', 'Creativity']);
  const [scores, setScores] = useState(() => JSON.parse(localStorage.getItem('scores')) || {});

  useEffect(() => {
    localStorage.setItem('judges', JSON.stringify(judges));
    localStorage.setItem('competitors', JSON.stringify(competitors));
    localStorage.setItem('criteria', JSON.stringify(criteria));
    localStorage.setItem('scores', JSON.stringify(scores));
  }, [judges, competitors, criteria, scores]);

  const handleScoreChange = (judge, competitor, criterion, value) => {
    setScores(prev => ({
      ...prev,
      [competitor]: {
        ...(prev[competitor] || {}),
        [judge]: {
          ...(prev[competitor]?.[judge] || {}),
          [criterion]: Number(value)
        }
      }
    }));
  };

  const getTotalScore = (competitor) => {
    const compScores = scores[competitor] || {};
    let total = 0;
    let count = 0;
    Object.values(compScores).forEach(judgeScores => {
      Object.values(judgeScores).forEach(score => {
        total += score;
        count++;
      });
    });
    return count > 0 ? total : 0;
  };

  const leaderboard = [...competitors].sort((a, b) => getTotalScore(b) - getTotalScore(a));

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Multi-Judge Scoring App</h1>

      {/* Controls */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <h2 className="font-semibold mb-2">Judges</h2>
          {judges.map((j, i) => (
            <div key={i} className="flex items-center mb-2">
              <input
                type="text"
                value={j}
                onChange={(e) => {
                  const newJudges = [...judges];
                  newJudges[i] = e.target.value;
                  setJudges(newJudges);
                }}
                className="border p-1 rounded w-full"
              />
              <button
                onClick={() => setJudges(judges.filter((_, idx) => idx !== i))}
                className="ml-2 text-red-500"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            onClick={() => setJudges([...judges, `Judge ${judges.length + 1}`])}
            className="bg-blue-500 text-white px-2 py-1 rounded"
          >
            Add Judge
          </button>
        </div>

        <div>
          <h2 className="font-semibold mb-2">Competitors</h2>
          {competitors.map((c, i) => (
            <div key={i} className="flex items-center mb-2">
              <input
                type="text"
                value={c}
                onChange={(e) => {
                  const newCompetitors = [...competitors];
                  newCompetitors[i] = e.target.value;
                  setCompetitors(newCompetitors);
                }}
                className="border p-1 rounded w-full"
              />
              <button
                onClick={() => setCompetitors(competitors.filter((_, idx) => idx !== i))}
                className="ml-2 text-red-500"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            onClick={() => setCompetitors([...competitors, `Competitor ${competitors.length + 1}`])}
            className="bg-blue-500 text-white px-2 py-1 rounded"
          >
            Add Competitor
          </button>
        </div>

        <div>
          <h2 className="font-semibold mb-2">Criteria</h2>
          {criteria.map((c, i) => (
            <div key={i} className="flex items-center mb-2">
              <input
                type="text"
                value={c}
                onChange={(e) => {
                  const newCriteria = [...criteria];
                  newCriteria[i] = e.target.value;
                  setCriteria(newCriteria);
                }}
                className="border p-1 rounded w-full"
              />
              <button
                onClick={() => setCriteria(criteria.filter((_, idx) => idx !== i))}
                className="ml-2 text-red-500"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            onClick={() => setCriteria([...criteria, `Criterion ${criteria.length + 1}`])}
            className="bg-blue-500 text-white px-2 py-1 rounded"
          >
            Add Criterion
          </button>
        </div>
      </div>

      {/* Scoring Table */}
      <div className="overflow-x-auto mb-6">
        <table className="table-auto border-collapse border border-gray-300 w-full text-sm">
          <thead>
            <tr>
              <th className="border p-2">Competitor</th>
              {judges.map((j) => (
                <th key={j} colSpan={criteria.length} className="border p-2 text-center">{j}</th>
              ))}
              <th className="border p-2">Total</th>
            </tr>
            <tr>
              <th></th>
              {judges.map((j) =>
                criteria.map((c) => (
                  <th key={`${j}-${c}`} className="border p-2">{c}</th>
                ))
              )}
              <th></th>
            </tr>
          </thead>
          <tbody>
            {competitors.map((c) => (
              <tr key={c}>
                <td className="border p-2 font-semibold">{c}</td>
                {judges.map((j) =>
                  criteria.map((crit) => (
                    <td key={`${c}-${j}-${crit}`} className="border p-1">
                      <input
                        type="number"
                        min="0"
                        max="10"
                        value={scores[c]?.[j]?.[crit] || ''}
                        onChange={(e) => handleScoreChange(j, c, crit, e.target.value)}
                        className="border p-1 w-16 rounded"
                      />
                    </td>
                  ))
                )}
                <td className="border p-2 font-bold">{getTotalScore(c)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Leaderboard */}
      <div>
        <h2 className="text-xl font-bold mb-2">Leaderboard</h2>
        <ol className="list-decimal pl-6">
          {leaderboard.map((c, idx) => (
            <li key={idx} className="mb-1">
              {c} — <span className="font-semibold">{getTotalScore(c)} pts</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
