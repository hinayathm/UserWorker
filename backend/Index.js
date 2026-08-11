import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import userRoutes from "./Routes/UserRouter.js";
import workerRoutes from "./Routes/WorkerRouter.js";
import { loginUser } from "./Controllers/UserControllers.js";
import loginRouter from "./Routes/LoginRouter.js";
import applicationRouter from "./Routes/ApplicationRouter.js";
import AdminRouter from "./Routes/AdminRouter.js";

const app = express();

app.use(cors());
app.use(express.json());


// IMAGE FOLDER ACCESS
app.use("/uploads", express.static("uploads"));


// ROUTES
app.use("/api/user", userRoutes);
app.use("/api/worker",workerRoutes);
app.use("/api/login",loginRouter);
app.use("/api/application",applicationRouter);
app.use("/api/admin",AdminRouter);


// DATABASE
mongoose
  .connect("mongodb://127.0.0.1:27017/userworker")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });


// SERVER
app.listen(8000, () => {
  console.log("Server running on port 8000");
});