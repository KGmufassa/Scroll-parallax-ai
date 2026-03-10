import express from "express";
import cors from "cors";
import { notFoundMiddleware, errorHandler } from "../middleware/errorHandler";
import { requestContextMiddleware } from "../middleware/requestContext";
import { rootRouter } from "./routes";

export function createApiServer() {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(requestContextMiddleware);

  app.get("/health/live", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.get("/health/ready", (_req, res) => {
    res.status(200).json({ status: "ready" });
  });

  app.use(rootRouter);
  app.use(notFoundMiddleware);
  app.use(errorHandler);

  return app;
}
