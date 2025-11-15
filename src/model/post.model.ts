import mongoose, { Schema } from "mongoose";

const postSchema = new Schema({
  comment: {
    type: String,
    required: true,
  },

  like: {
    type: Number,
    required: true,
  },

  //Relation in mongodb

  user: {
    type: Schema.Types.ObjectId,
    ref: "user",
  },
});

export const postModel = mongoose.model("post", postSchema);
