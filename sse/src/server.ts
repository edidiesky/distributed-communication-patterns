import dotenv from "dotenv";
dotenv.config();

import { app } from "./app";
import logger from "./utils/logger";
const port = process.env.PORT;

const server = app.listen(port, () => {
  logger.info(`Server is running on http://localhost:${port}`);
});

const gracefulShutdown = (signal: string) => {
  logger.info(`Signal, ${signal} has been received!`);
  server.close((err) => {
    if (err) {
      logger.error("The server received this error during shutdown:", err);
      process.exit(1);
    }
    logger.info("[server] All connections closed");
    process.exit(0);
  });
};


process.on("unhandledRejection", (reason) => {
  logger.error("[server] Unhandled rejection", reason);
  gracefulShutdown("unhandledRejection");
});

process.on("uncaughtException", (error) => {
  logger.error("[server] Uncaught exception", error);
  gracefulShutdown("uncaughtException");
});

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

