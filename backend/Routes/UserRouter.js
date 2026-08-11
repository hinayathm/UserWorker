import express from "express";

import {
  registerUser,
  loginUser,
  userProfile,
  userupdate,
  blockuser,
} from "../Controllers/UserControllers.js";
import { upload } from "../Middleware/Multer.js";


const userRoutes = express.Router();


userRoutes.post("/register",upload.single("profileImage"),registerUser);
userRoutes.post("/login", loginUser);
userRoutes.get("/userProfile/:userid",userProfile);
userRoutes.put('/userupdate/:id',upload.single('image'),userupdate);
userRoutes.put("/blockuser/:userid", blockuser);


export default userRoutes;