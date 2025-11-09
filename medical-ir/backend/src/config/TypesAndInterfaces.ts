import mongoose from "mongoose";

export interface IImage extends Document {
  filename: string;
  contentType: string;
  uploadDate: Date;
  description?: string;
  embedding?: number[];
  tags?: string[];
  url: string;
}


export interface IText extends Document {
  title: string;
  content: string;
  keywords: string[];
  relatedImage?: mongoose.Types.ObjectId; // link to image metadata
  createdAt: Date;
}