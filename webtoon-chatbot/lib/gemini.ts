import { GoogleGenerativeAI } from "@google/generative-ai";
import { Webtoon } from "./types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function getRecommendation(prompt: string, webtoons: Webtoon[]) {
    // We should only pass a subset of webtoons or summary to avoid token limit
    // But for this example, we'll try to find some relevant ones first if possible 
    // or just pass a representative sample.

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

    const systemPrompt = `당신은 웹툰 추천 전문가입니다. 사용자의 취향에 맞는 웹툰을 제공된 데이터리스트에서 찾아 추천해주세요.
추천할 때는 구체적인 이유를 함께 설명해주세요. 
제공된 데이터에 없는 웹툰은 추천하지 마세요.
답변은 친절하고 정중하게 해주세요.

웹툰 데이터 (일부):
${JSON.stringify(webtoons.slice(0, 50).map(w => ({ title: w.title, author: w.author, genre: w.genre, story: w.story?.substring(0, 100) })), null, 2)}
`;

    const result = await model.generateContent([systemPrompt, prompt]);
    const response = await result.response;
    return response.text();
}
