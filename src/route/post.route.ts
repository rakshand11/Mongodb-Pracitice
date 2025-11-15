import { Router } from "express";
import {
  dataController,
  postController,
} from "../controller/post.controller.js";

export const postRouter = Router();

postRouter.post("/work", postController);
postRouter.get("/info", dataController);
