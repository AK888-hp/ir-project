import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);

export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const model = genAI.getGenerativeModel({ model: "text-embedding-004" }); // ✅ correct model name

    const result = await model.embedContent(text); // no `contents` array needed

    return result.embedding.values; // ✅ this is the embedding array
  } catch (error) {
    console.error("❌ Embedding generation failed:", error);
    throw error;
  }
}
