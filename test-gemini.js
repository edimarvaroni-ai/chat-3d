import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function test() {
    try {
        const result = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: "Olá, qual é a sua função?",
        });

        console.log("Resposta da API:");
        console.log("Type:", typeof result.text);
        console.log("Texto:", result.text);
        console.log("Result completo:", JSON.stringify(result, null, 2));
    } catch (error) {
        console.error("Erro:", error);
    }
}

test();
