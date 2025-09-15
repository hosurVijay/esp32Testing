import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

const app = express();
app.use(
  cors({
    origin: "*",
    credentials: false,
  })
);
app.use(express.urlencoded({ limit: "16kb" }));
app.use(express.json({ limit: "16kb" }));

import testRouter from "./routes/espData.route.js";
app.use("/api/v1/testData", testRouter);

export { app };
