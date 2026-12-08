import "reflect-metadata";
import express, { Express, Request, Response } from "express";
import { container } from "./containers/container";
import { ErrorHandlerMiddleware } from "./middlewares/ErrorHandlerMiddleware";
import { createTaskRoutes } from "./routes/taskRoutes";

export function createApp(): Express {
  const app = express();
  app.use(express.json());

  const errorHandler = container.resolve(ErrorHandlerMiddleware);

  app.get("/api/health", (req: Request, res: Response) => {
    res.json({ status: "ok" });
  });

  app.use("/api/tasks", createTaskRoutes());

  app.use((req: Request, res: Response) => {
    res.status(404).json({ error: "Route not found" });
  });

  app.use(errorHandler.handler.bind(errorHandler));

  return app;
}
