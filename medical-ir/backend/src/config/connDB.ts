import mongoose from "mongoose";

let bucket: mongoose.mongo.GridFSBucket | null = null;

mongoose.connection.once("open", () => {
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("Database not initialized yet");
  }
  bucket = new mongoose.mongo.GridFSBucket(db, { bucketName: "medicalImages" });
  console.log("✅ GridFS Bucket initialized");
});

export { bucket };
