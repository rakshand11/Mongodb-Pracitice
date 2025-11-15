import type { Request, Response } from "express";
import { userModel } from "../model/user.model.js";
import { postModel } from "../model/post.model.js";
import mongoose from "mongoose";

export const userController = async (req: Request, res: Response) => {
  const { name, gmail } = req.body;
  if (!name && !gmail) {
    res.status(400).json({
      msg: "name and gmail not provided",
    });
    return;
  }

  try {
    const user = await userModel.create({
      name: name,
      gmail: gmail,
    });

    res.status(201).json({
      msg: "information provided successfully",
      user: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      msg: "internal server error",
    });
  }
};

export const createPostController = async (req: Request, res: Response) => {
  const { UserId } = req.params;
  const { comment, like } = req.body;
  if (!UserId) {
    res.status(400).json({
      msg: "user Id not provided",
    });
    return;
  }
  if (!comment && !like) {
    res.status(400).json({
      msg: "comment and like not provided",
    });
    return;
  }

  const user = await userModel.findById(UserId);

  if (!user) {
    res.status(404).json({
      msg: "post is not found",
    });
    return;
  }

  const post = await postModel.create({
    comment,
    like,
    user: user,
  });

  res.status(201).json({
    msg: "comment and like provided",
    post: post,
  });
};

export const getPostController = async (req: Request, res: Response) => {
  const { PostId } = req.params;

  const post = await postModel.findById(PostId);

  if (!post) {
    res.status(400).json({
      msg: "post not found",
    });
    return;
  }

  res.status(200).json({
    msg: "post founded",
    post,
  });
};

//PUT REQUEST

export const updateUser = async (req: Request, res: Response) => {
  const { UserId } = req.params;
  const { name, gmail } = req.body;

  const updatedUser = await userModel.findByIdAndUpdate(
    UserId,
    {
      name,
      gmail,
    },
    {
      new: true,
    }
  );

  if (!updateUser) {
    res.status(400).json({
      msg: "user not found",
    });
    return;
  }

  res.status(200).json({
    msg: "changed successfully",
    updatedUser,
  });
};

//DELETE REQUEST

export const deleteUser = async (req: Request, res: Response) => {
  const { UserId } = req.params;

  const deletedUser = await userModel.findByIdAndDelete(UserId);

  if (!deletedUser) {
    res.status(404).json({
      msg: "user id not available",
    });
    return;
  }

  res.status(200).json({
    msg: "user id deleted successfully",
    deletedUser,
  });
};
