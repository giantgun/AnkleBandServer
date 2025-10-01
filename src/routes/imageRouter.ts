import express from "express";
import asyncHandler from "express-async-handler";
import { image_upload } from "../controllers/imageController";
import { generic } from "../controllers/genericController";
import { get_text_description } from "../controllers/aiController";

const router = express.Router();

router.post(
  "/",
  asyncHandler(image_upload),
  asyncHandler(get_text_description),
);
router.get("/", asyncHandler(generic));

export default router;
