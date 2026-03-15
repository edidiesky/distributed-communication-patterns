import express from "express";

import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { globalErrorHandler } from "./utils/errorHandler";
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "*",
  }),
);
app.use(morgan("dev"));

app.use("/api/v1/jobs");

app.use(globalErrorHandler)
export { app };
