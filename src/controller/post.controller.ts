import type { Request, Response } from "express";
import { postModel } from "../model/post.model.js";

export const postController = async (req: Request, res: Response) => {
  try {
    const { comment, like } = req.body;
    if (!comment && !like) {
      res.status(400).json({
        msg: " comment and network failed to load",
      });
      return;
    }

    const post = await postModel.create({
      comment: comment,
      like: like,
    });

    res.status(200).json({
      msg: "comment and like sent successfully",

      comment: comment,
      like: like,
    });
  } catch (error) {
    console.error(error);
    {
      res.status(500).json({
        msg: "internal server error",
      });
    }
  }
};

export const dataController = async (req: Request, res: Response) => {
  const post = await postModel.find();

  res.status(200).json({
    post: post,
  });
};
