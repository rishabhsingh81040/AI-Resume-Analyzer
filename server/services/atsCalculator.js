const calculateATSScore = (text) => {
    if (!text) return 0;
  let score = 0;

  const keywords = [
    "react",
    "node",
    "mongodb",
    "javascript",
    "express",
    "html",
    "css",
    "git",
  ];

  const lowerText = text.toLowerCase();

  keywords.forEach((keyword) => {
    if (lowerText.includes(keyword)) {
      score += 10;
    }
  });

  if (score > 100) {
    score = 100;
  }

  return score;
};

module.exports = calculateATSScore;