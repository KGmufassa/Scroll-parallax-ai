import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { authController } from "./controllers/authController";
import { billingController } from "./controllers/billingController";
import { jobsController } from "./controllers/jobsController";
import { projectsController } from "./controllers/projectsController";
import { publicController } from "./controllers/publicController";

const apiV1 = Router();

apiV1.use(authMiddleware);
apiV1.use("/projects", projectsController);
apiV1.use("/jobs", jobsController);
apiV1.use("/billing", billingController);

export const rootRouter = Router();
rootRouter.use("/api/v1", publicController);
rootRouter.use("/api/v1", authController);
rootRouter.use("/api/v1", apiV1);
