import { NextFunction, Request, Response } from "express";
import path from "path";
import fs from "fs";

export async function get_audio(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<any> {
  const filePath = path.join(__dirname, "../../current.pcm"); // Path to your file
  if (!filePath) return res.sendStatus(400);

  // const fileStream = fs.createReadStream(filePath);

  // Set appropriate headers for file download
  console.log("Audio sent!")
  res.setHeader("Content-Type", "audio/pcm"); // Or the appropriate MIME type
  res.sendFile(filePath);

  // fileStream.pipe(res);

  // // Optional: Handle errors during streaming
  // fileStream.on("error", (err) => {
  //   console.error("Error streaming file:", err);
  //   res.status(500).send("Error downloading file.");
  // });
}
