import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config.js";
import { connectdb } from "./config/db.js";
import userRouter from "./routes/userRoutes.js";
import bookrouter from "./routes/bookRoutes.js";
import reviewrouter from "./routes/reviewRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

connectdb();

app.use("/api/user", userRouter);
app.use("/api/review", reviewrouter);
app.use("/api/book", bookrouter);
app.use("/api/ai", aiRoutes);
app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("API working");
});

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
