import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI(process.env.GOOGLE_API_KEY);

const answerPolish = async (userQuery, faqs) => {
  const context = faqs
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n\n");

  const prompt = `
You are a helpful FAQ assistant.
User question: "${userQuery}"

Here are possible FAQ answers:
${context}

Please provide the best, clear, and natural-sounding answer in plain sentences. 
Do not use lists, stars, or markdown formatting. 
Just return one friendly paragraph that a human would say.
If no FAQ is relevant, say "Sorry, I don’t know the answer."
`;

  try {
    const resp = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
    });

    return { data: resp.text, status: 200 };
  } catch (error) {
    console.error(
      "Error in answerPolish:",
      error.response?.data || error.message
    );
    return { data: error.response?.data || error.message, status: 500 };
  }
};

export default answerPolish;
