"use server";

import { getRecommendation } from "@/lib/gemini";
import { getWebtoons } from "@/lib/webtoons";

export async function askChatbot(prompt: string) {
    const webtoons = getWebtoons();
    return await getRecommendation(prompt, webtoons);
}
