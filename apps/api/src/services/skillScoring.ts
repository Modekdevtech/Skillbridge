export async function skillScoring(userId: string) {
  const githubScore = Math.floor(Math.random() * 100);
  const figmaScore = Math.floor(Math.random() * 100);
  const mediumScore = Math.floor(Math.random() * 100);

  const total = (githubScore + figmaScore + mediumScore) / 3;

  return {
    total,
    details: [
      { name: "GitHub", score: githubScore, source: "github" },
      { name: "Figma", score: figmaScore, source: "figma" },
      { name: "Medium", score: mediumScore, source: "medium" }
    ]
  };
}
