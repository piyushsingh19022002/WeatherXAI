import { Router } from "express";
import type { AppConfig } from "../../core/config.js";

export function createHealthRouter(config: AppConfig): Router {
  const router = Router();

  router.get("/health", (_req, res) => {
    res.status(200).json({
      success: true,
      service: config.serviceName,
      status: "healthy",
      timestamp: new Date().toISOString(),
      version: config.apiVersion,
      environment: config.nodeEnv,
    });
  });

  return router;
}
