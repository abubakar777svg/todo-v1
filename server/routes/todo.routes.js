import express from "express";
import {
  updateIsCompleted,
  addTodo,
  deleteTodo,
  getAllTodo,
  updateTodo,
} from "../controllers/todo.controllers.js";
import { isAuth } from "../middlewares/isAuth.js";
const todoRouter = express.Router();

todoRouter.post("/add", isAuth, addTodo);
todoRouter.post("/update", isAuth, updateTodo);
todoRouter.post("/delete", isAuth, deleteTodo);
todoRouter.get("/all", isAuth, getAllTodo);
todoRouter.post("/complete", isAuth, updateIsCompleted);

export default todoRouter;
