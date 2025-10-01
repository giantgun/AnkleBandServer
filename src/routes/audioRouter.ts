import express from "express";
import asyncHandler from "express-async-handler";
import { get_audio } from "../controllers/descriptionController";

const router = express.Router();

router.get("/", asyncHandler(get_audio));

export default router;
