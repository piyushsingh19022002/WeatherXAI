import { Router } from "express";
import type { AppConfig } from "../../core/config.js";
import { createHealthRouter } from "./health.routes.js";

export function createApiV1Router(config: AppConfig): Router {
  const router = Router();
  router.use("/", createHealthRouter(config));
  return router;
}
