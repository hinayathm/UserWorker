import express from "express";
import { registerlogin } from "../Controllers/LoginControllers.js";

const loginRouter = express.Router();

loginRouter.post("/check", registerlogin);

export default loginRouter;