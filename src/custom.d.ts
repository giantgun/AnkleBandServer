declare namespace Express {
  export interface Request {
    base64Image: string;
    mimetype: string;
  }
}

declare module "node-cron";

declare module "nodemailer";
