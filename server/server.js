import dotenv from "dotenv";
dotenv.config();
import express from "express";
const app = express();
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectDb } from "./config/mongodb.js";
import userRouter from "./routes/user.routes.js";
import todoRouter from "./routes/todo.routes.js";

// middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// routes
app.use("/api/user", userRouter);
app.use("/api/todo", todoRouter);
connectDb();
app.listen(process.env.PORT, () => {
  console.log(`Your app listening on port ${process.env.PORT}`);
});
