import express from "express";
import { viewUsers } from "../Controllers/AdminController.js";

const AdminRouter = express.Router();

AdminRouter.get("/viewusers", viewUsers);
export default AdminRouter;