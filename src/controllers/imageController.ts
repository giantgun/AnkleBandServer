import { NextFunction, Request, Response } from "express";
import fs from "fs";

export async function image_upload(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<any> {
  console.log("req body", req.body)
  const image = req.body.image;

//   //image validation
//   if (!image) return res.sendStatus(400);

//   // check file is image
//   if (!/^image/.test(image.mimetype)) return res.sendStatus(400);

//   const mimetype = image.mimetype.split("/")[1];

//   //store image
//   await image.mv(__dirname + "/upload/" + `currentImg.${mimetype}`);
// 1
//   const readFile = await fs.promises.readFile(
//     "src/controllers/upload/currentImg." + mimetype,
//   );
//   let base64Image = await (Buffer as any)
//     .from(readFile, "binary")
//     .toString("base64");

  req.base64Image = image;
  req.mimetype = "jpeg";
  next();
}
