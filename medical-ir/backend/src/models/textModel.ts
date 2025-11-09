import mongoose, { Schema, Document } from "mongoose";
import { IText } from "../config/TypesAndInterfaces";


const TextSchema = new Schema<IText>({
  title: { type: String, required: true },
  content: { type: String, required: true },
  keywords: { type: [String], required: true },
  relatedImage: { type: Schema.Types.ObjectId, ref: "Image" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IText>("Text", TextSchema);
