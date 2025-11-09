import { Request, Response } from "express";
import ImageModel from "../models/imageModel";
import { generateEmbedding } from "../utils/embeddingService"; // ✅ Gemini-based embedding

export const uploadImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const file = req.file as any;

    if (!file) {
      res.status(400).json({ message: "No file uploaded" });
      return;
    }

    const description = req.body.description || "";
    const tags = req.body.tags ? req.body.tags.split(",").map((t: string) => t.trim()) : [];

    // 🧠 Generate Gemini embedding for the combined description + tags
    const textToEmbed = `${description} ${tags.join(" ")}`.trim();
    const embedding = await generateEmbedding(textToEmbed);

    const newImage = new ImageModel({
      url: file.path, // Cloudinary image URL
      filename: file.originalname,
      contentType: file.mimetype,
      description,
      tags,
      embedding,
    });

    await newImage.save();

    res.status(201).json({
      message: "✅ Image uploaded successfully with Gemini embedding",
      image: newImage,
    });
  } catch (error) {
    console.error("❌ Upload error:", error);
    res.status(500).json({ message: "Image upload failed", error });
  }
};
