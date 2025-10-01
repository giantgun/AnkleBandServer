import express from "express";
import dotenv from "dotenv";
import imageRouter from "./routes/imageRouter";
import bodyParser from "body-parser";
import fileUpload from "express-fileupload";
import audioRouter from "./routes/audioRouter";

dotenv.config();

const app = express();

//middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(fileUpload());
app.use(express.static("public"));

//routes
app.use(/\/upload*/, imageRouter);
app.use(/\/audio*/, audioRouter);

//error handling
app.use((req, res, next) => {
  const err: any = new Error("Not Found");
  err["status"] = 404;
  next(err);
});

export default app;
