import express from "express";
import { acceptApplication, cancelApplication, cancelledApplications, completedApplication, completedApplications, createApplication, PendingApplications, rejectApplication, userapplication, workerapplication, workerwork } from "../Controllers/ApplicationController.js";

const applicationRouter = express.Router();

applicationRouter.post("/apply",workerapplication );
applicationRouter.post("/createapplication",createApplication);
applicationRouter.get("/userapplication/:userid",userapplication);
applicationRouter.get("/workerwork/:workerid", workerwork);
applicationRouter.put("/cancelapplication/:applicationid",cancelApplication);
applicationRouter.put("/acceptapplication/:applicationid",acceptApplication);
applicationRouter.put("/rejectapplication/:applicationid",rejectApplication);
applicationRouter.put("/completeapplication/:applicationid",completedApplication);
applicationRouter.get("/completedApplications",completedApplications);
applicationRouter.get("/pendingApplications",PendingApplications);
applicationRouter.get("/cancelledApplications",cancelledApplications);

export default applicationRouter;