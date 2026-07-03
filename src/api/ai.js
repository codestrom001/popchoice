import axios from "axios";

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export async function getMovieRecommendation(answers) {
  const prompt = `
You are an expert movie recommendation AI.

Based on the user's answers, recommend ONE movie.

User Answers:
- Favorite Movie: ${answers.movie}
- Preference: ${answers.mood}
- Mood: ${answers.type}

IMPORTANT:
Return ONLY valid JSON.
Do NOT use markdown.
Do NOT wrap the response with \`\`\`json.
Do NOT write explanations.

Example:
{
  "title": "Inception",
  "year": "2010",
  "description": "A skilled thief enters dreams to steal secrets.",
  "why": "You enjoy intelligent and exciting movies with unique stories."
}
`;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    let text = response.data.choices[0].message.content;

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(text);
  } catch (error) {
    console.error("AI Error:", error);

    return {
      title: "Oops!",
      year: "",
      description: "Something went wrong while getting your movie recommendation.",
      why: "Please try again in a few seconds."
    };
  }
}