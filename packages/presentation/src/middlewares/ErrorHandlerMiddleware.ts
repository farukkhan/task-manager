import { inject, injectable } from "tsyringe";
import { Request, Response, NextFunction } from "express";
import { ILogger } from "@task-manager/application";

interface ClientError extends Error {
  status: number;
}

function isClientError(error: unknown): error is ClientError {
  return (
    error instanceof Error &&
    "status" in error &&
    typeof error.status === "number" &&
    error.status >= 400 &&
    error.status < 500 &&
    "expose" in error &&
    error.expose === true
  );
}

@injectable()
export class ErrorHandlerMiddleware {
  constructor(@inject("ILogger") private logger: ILogger) {}

  handler(error: unknown, req: Request, res: Response, next: NextFunction) {
    if (res.headersSent) {
      this.logger.error("Error after response started", error);
      next(error);
      return;
    }

    if (isClientError(error)) {
      this.logger.warn(`Client error ${error.status}: ${error.message}`);
      res.status(error.status).json({ error: error.message });
      return;
    }

    this.logger.error("An error occurred:", error);
    res.status(500).json({ error: "An unexpected error occurred" });
  }
}
