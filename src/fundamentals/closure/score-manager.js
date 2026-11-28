function createScoreManager(initialScore = 0) {
  let score = initialScore;

  return {
    add(points) {
      score += points;
      return score;
    },
    getScore() {
      return score;
    },
  };
}

const scoreA = createScoreManager(10);
const scoreB = createScoreManager(5);

console.log(scoreA.add(2)); // 12
console.log(scoreB.add(1)); // 6
console.log(scoreA.getScore()); // 12
console.log(scoreB.getScore()); // 6
