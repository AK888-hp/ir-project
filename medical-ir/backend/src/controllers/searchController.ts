import { Request, Response } from "express";
import ImageModel from "../models/imageModel";
import { generateEmbedding } from "../utils/embeddingService";

// Helper to compute cosine similarity between two vectors
const cosineSimilarity = (a: number[], b: number[]): number => {
  const dot = a.reduce((sum, ai, i) => sum + ai * b[i], 0);
  const normA = Math.sqrt(a.reduce((sum, ai) => sum + ai * ai, 0));
  const normB = Math.sqrt(b.reduce((sum, bi) => sum + bi * bi, 0));
  return dot / (normA * normB);
};

export const searchImages = async (req: Request, res: Response): Promise<void> => {
  try {
    const { query } = req.body;

    if (!query) {
      res.status(400).json({ message: "Missing search query" });
      return;
    }

    // 1️⃣ Generate embedding for the query text using Gemini
    const queryEmbedding = await generateEmbedding(query);

    // 2️⃣ Fetch all stored images (with embeddings) from MongoDB
    const images = await ImageModel.find({ embedding: { $exists: true, $ne: [] } });

    // 3️⃣ Compute cosine similarity between query and each image
    const scored = images
      .map((img) => ({
        image: img,
        score: cosineSimilarity(queryEmbedding, img.embedding || []),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10); // return top 10 matches

    // 4️⃣ Return top matching images
    res.status(200).json({
      query,
      results: scored.map(({ image, score }) => ({
        _id: image._id,
        url: image.url,
        description: image.description,
        tags: image.tags,
        score: score.toFixed(3),
      })),
    });
  } catch (error) {
    console.error("❌ Search error:", error);
    res.status(500).json({ message: "Search failed", error });
  }
};
