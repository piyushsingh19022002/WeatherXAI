import { randomUUID } from "node:crypto";
import express, { type Express } from "express";
import { createApiV1Router } from "../api/routes/index.js";
import { loadConfig, type AppConfig } from "./config.js";
import { createErrorHandler, notFoundHandler } from "./errors.js";

export function createApp(config: AppConfig = loadConfig()): Express {
  const app = express();

  app.disable("x-powered-by");

  app.use((req, res, next) => {
    const requestId = randomUUID();
    res.locals.requestId = requestId;
    res.setHeader("X-Request-Id", requestId);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");

    const origin = req.headers.origin;
    if (origin && origin === config.corsOrigin) {
      res.setHeader("Access-Control-Allow-Origin", config.corsOrigin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
    }

    if (req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }

    next();
  });

  app.use(express.json({ limit: config.jsonBodyLimit }));
  app.use("/api/v1", createApiV1Router(config));
  app.use(notFoundHandler);
  app.use(createErrorHandler(config.nodeEnv));

  return app;
}
