import express from "express";
import { upload } from "../Middleware/Multer.js";
import { blockWorker, registerworker, workerProfile, workers, workerupdate } from "../Controllers/WorkerControllers.js";

const workerRoutes = express.Router();

workerRoutes.post("/register", registerworker);
workerRoutes.get(  "/workerProfile/:workerid",workerProfile);
workerRoutes.get("/allworker",workers);
workerRoutes.put("/blockworker/:workerid", blockWorker);
workerRoutes.put("/workerupdate/:id",workerupdate);

export default workerRoutes ;