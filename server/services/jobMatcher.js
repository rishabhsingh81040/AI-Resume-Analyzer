const calculateJobMatch = (resumeText, jobDescription) => {
  const skills = [
    "react",
    "node",
    "mongodb",
    "javascript",
    "express",
    "html",
    "css",
    "git",
  ];

  const resume = resumeText.toLowerCase();
  const jd = jobDescription.toLowerCase();

  let matched = 0;
  let totalRequired = 0;
  const missingSkills = [];

  skills.forEach((skill) => {
    if (jd.includes(skill)) {
      totalRequired++;

      if (resume.includes(skill)) {
        matched++;
      } else {
        missingSkills.push(skill);
      }
    }
  });

  const matchScore =
    totalRequired === 0
      ? 0
      : Math.round((matched / totalRequired) * 100);

  return {
  matchScore,
  missingSkills,
  suggestions: missingSkills.map((skill) => {
    const tips = {
      react: "React components, hooks practice karo",
      node: "Express + REST API banane practice karo",
      mongodb: "CRUD operations strong karo",
      javascript: "ES6 + async/await practice karo",
      express: "Backend routing build karo",
      html: "Semantic HTML sikho",
      css: "Flexbox + Grid practice karo",
      git: "Git commands aur GitHub workflow sikho",
    };

    return {
      skill,
      advice: tips[skill] || "Daily practice karo is skill ko",
    };
  }),
};
};

module.exports = calculateJobMatch;