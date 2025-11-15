import mongoose, { Schema } from "mongoose";
import { ref } from "process";

const userSchema = new Schema({
  name: {
    type: String,
  },
  gmail: {
    type: String,
  },

  user: {
    type: Schema.Types.ObjectId,
    ref: "post",
  },
});

export const userModel = mongoose.model("user", userSchema);
