import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    commonKey: {
      type: Schema.Types.ObjectId,
      ref: "LOGIN",
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },

    profileImage: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      default: "user",
    },
     isBlocked: {
    type: Boolean,
    default: false,
  },
  },
  { timestamps: true }
);

const USER = mongoose.model("USER", userSchema);

export default USER;