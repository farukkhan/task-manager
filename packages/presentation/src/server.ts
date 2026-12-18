import "dotenv/config"; // first: loads .env before anything reads process.env
import "reflect-metadata"; // must be first: tsyringe needs it when infrastructure loads
import { disconnectDatabase } from "@task-manager/infrastructure";
import { createApp } from "./app";
import { loadConfig } from "./config/config";

const SHUTDOWN_TIMEOUT_MS = 8_000;

const config = loadConfig();
const app = createApp();

const server = app.listen(config.port, (error?: Error) => {
  if (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }

  console.log(`Server is running on port ${config.port}`);
});

let isShuttingDown = false;

function shutdown(signal: string): void {
  if (isShuttingDown) return;
  isShuttingDown = true;

  console.log(`${signal} received, shutting down`);

  // Safety net: force exit if a request never finishes
  setTimeout(() => {
    console.error("Shutdown timed out");
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS).unref();

  // Stops accepting connections; the callback runs when current requests finish
  server.close(async () => {
    try {
      await disconnectDatabase();
      console.log("Shutdown complete");
      process.exit(0);
    } catch (error) {
      console.error("Error during shutdown", error);
      process.exit(1);
    }
  });
}

process.on("SIGTERM", () => shutdown("SIGTERM")); // Docker, Azure
process.on("SIGINT", () => shutdown("SIGINT")); // Ctrl+C
