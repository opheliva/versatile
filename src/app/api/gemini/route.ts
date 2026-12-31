import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
  try {
    const { word } = await req.json();

    if (!word) return NextResponse.json({ error: "No word provided" }, { status: 400 });

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      Act as an English teacher. Analyze the word: "${word}".
      Return ONLY a JSON object. No markdown, no backticks.
      Format:
      {
        "word": "${word}",
        "partOfSpeech": "noun/verb/adj",
        "vietnameseMeaning": "natural meaning",
        "example": "B1-B2 level sentence"
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    
    // Clean up potential markdown backticks if AI includes them
    const cleanJson = text.replace(/```json|```/g, "").trim();
    
    return NextResponse.json(JSON.parse(cleanJson));
  } catch (error) {
    console.error("Gemini Route Error:", error);
    return NextResponse.json({ error: "AI processing failed" }, { status: 500 });
  }
}