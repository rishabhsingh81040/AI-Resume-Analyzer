const generateFeedback = (text) => {
  const feedback = [];

  const lowerText = text.toLowerCase();

  if (!lowerText.includes("github")) {
    feedback.push("Add your GitHub profile link");
  }

  if (!lowerText.includes("linkedin")) {
    feedback.push("Add your LinkedIn profile link");
  }

  if (!lowerText.includes("project")) {
    feedback.push("Add more project details");
  }

  if (!lowerText.includes("skill")) {
    feedback.push("Create a dedicated Skills section");
  }

  if (feedback.length === 0) {
    feedback.push("Resume looks good. Keep improving projects and achievements.");
  }

  return feedback;
};

module.exports = generateFeedback;