import express from "express";
import { searchImages } from "../controllers/searchController";

const router = express.Router();

// POST /api/search
router.post("/", searchImages);

export default router;
