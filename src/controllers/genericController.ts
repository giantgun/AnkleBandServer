import { NextFunction, Request, Response } from "express";

export async function generic(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<any> {
  const image = req;
  console.log("body: ", image.body);
  res.sendStatus(200);
}
