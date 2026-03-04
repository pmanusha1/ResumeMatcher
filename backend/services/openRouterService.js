const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const compareResumeWithJD = async (resumeText, jobDescription) => {
  const completion = await client.chat.completions.create({
    model: "openai/gpt-3.5-turbo",
    messages: [
      {
        role: "user",
        content: `
You are an ATS system.

Resume:
${resumeText}

Job Description:
${jobDescription}

Return ONLY valid JSON:

{
  "matchScore": number,
  "matchingSkills": string[],
  "missingSkills": string[],
  "suggestions": string[]
}
        `,
      },
    ],
  });

  const text = completion.choices[0].message.content;

  return JSON.parse(text);
};

module.exports = compareResumeWithJD;