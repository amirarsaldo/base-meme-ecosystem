// Minimal leaderboard module

const scores = new Map();

function addScore(user, points) {
  const cur = scores.get(user) || 0;
  scores.set(user, cur + points);
}

function top(n = 10) {
  return Array.from(scores.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, n);
}

module.exports = { addScore, top };
