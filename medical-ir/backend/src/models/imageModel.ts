import mongoose, { Schema, Document } from "mongoose";
import { IImage } from "../config/TypesAndInterfaces";



const ImageSchema = new Schema<IImage>({
  filename: { type: String, required: true },
  contentType: { type: String, required: true },
  uploadDate: { type: Date, default: Date.now },
  embedding: { type: [Number], index: "2dsphere" },
  description: { type: String },
  tags: { type: [String] },
  url: { type: String, required: true },
});

export default mongoose.model<IImage>("Image", ImageSchema);
