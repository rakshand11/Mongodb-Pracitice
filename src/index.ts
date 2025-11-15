import express from "express";
import { postRouter } from "./route/post.route.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { userRouter } from "./route/user.route.js";
dotenv.config();

export const app = express();

const PORT = 3000;

mongoose.connect(process.env.MONGO_URI || "");

try {
  console.log("success");
} catch (error) {
  console.error(error);
}

app.use(express.json()); // important!

app.use("/post", postRouter);
app.use("/user", userRouter);

app.listen(PORT, () => {
  console.log(`Server running on the port ${PORT}`);
});

//heyyy
