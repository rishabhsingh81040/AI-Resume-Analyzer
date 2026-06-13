const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const getResumeFeedback = async (resumeText) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-3.5-flash",
  });

  const prompt = `
Analyze this resume and provide:

1. Strengths
2. Weaknesses
3. ATS Improvements
4. Missing Skills
5. Final Rating out of 10

Resume:

${resumeText}
`;

  const result = await model.generateContent(
    prompt
  );

  return result.response.text();
};

module.exports = getResumeFeedback;