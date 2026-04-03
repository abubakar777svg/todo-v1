import express from "express";
import {
  getUser,
  userLogin,
  userLogout,
  userRegister,
} from "../controllers/user.controllers.js";
import { isAuth } from "../middlewares/isAuth.js";
const userRouter = express.Router();

userRouter.post("/login", userLogin);
userRouter.post("/register", userRegister);
userRouter.get("/logout", userLogout);
userRouter.get("/me", isAuth, getUser);

export default userRouter;
