import mongoose, { Schema } from "mongoose";


const workerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    commonKey:{
           type:Schema.Types.ObjectId,
           ref:"LOGIN",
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

    workType: {
      type: String,
      required: true,
    },

    experience: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },

    role: {
      type: String,
      default: "worker",
    },

     isBlocked: {
    type: Boolean,
    default: false,
  },
  },
  { timestamps: true }
);

const WORKER = mongoose.model("WORKER", workerSchema);

export default WORKER;