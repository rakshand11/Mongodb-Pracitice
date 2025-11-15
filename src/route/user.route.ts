import { Router } from "express";
import {
  createPostController,
  deleteUser,
  getPostController,
  updateUser,
  userController,
} from "../controller/user.controller.js";

export const userRouter = Router();

userRouter.post("/create", userController);
userRouter.post("/post/:UserId", createPostController);
userRouter.get("/post/:PostId", getPostController);
userRouter.put("/update/:UserId", updateUser);
userRouter.delete("/delete/:UserId", deleteUser);
