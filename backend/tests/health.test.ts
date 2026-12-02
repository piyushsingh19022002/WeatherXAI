import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../app/core/app.js";
import { loadConfig } from "../app/core/config.js";
import { AppError, createErrorHandler } from "../app/core/errors.js";

describe("Express backend foundation", () => {
  const testConfig = loadConfig({ NODE_ENV: "test", PORT: "4000" });
  const app = createApp(testConfig);

  it("GET /api/v1/health returns HTTP 200 with service metadata and valid timestamp", async () => {
    const res = await request(app).get("/api/v1/health");

    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toMatch(/application\/json/);
    expect(res.body).toMatchObject({
      success: true,
      service: "weatherxai-backend",
      status: "healthy",
      version: "1",
      environment: "test",
    });

    const parsedDate = Date.parse(res.body.timestamp);
    expect(Number.isNaN(parsedDate)).toBe(false);
  });

  it("returns HTTP 404 with JSON error envelope for unknown routes", async () => {
    const res = await request(app).get("/api/v1/does-not-exist");

    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
    expect(res.body.error.code).toBe("NOT_FOUND");
    expect(typeof res.body.error.requestId).toBe("string");
  });

  it("handles operational and unexpected errors safely without leaking stack traces", async () => {
    const errorApp = express();
    errorApp.get("/boom-op", () => {
      throw new AppError(422, "VALIDATION_FAILED", "Invalid input");
    });
    errorApp.get("/boom-unexpected", () => {
      throw new Error("Sensitive internal detail");
    });
    errorApp.use(createErrorHandler("production"));

    const opRes = await request(errorApp).get("/boom-op");
    expect(opRes.status).toBe(422);
    expect(opRes.body.error).toMatchObject({
      code: "VALIDATION_FAILED",
      message: "Invalid input",
    });

    const unexpectedRes = await request(errorApp).get("/boom-unexpected");
    expect(unexpectedRes.status).toBe(500);
    expect(unexpectedRes.body.error).toMatchObject({
      code: "INTERNAL_ERROR",
      message: "Internal server error",
    });
    expect(JSON.stringify(unexpectedRes.body)).not.toContain("Sensitive");
  });

  it("validates PORT and NODE_ENV in loadConfig", () => {
    expect(() => loadConfig({ PORT: "not-a-number" })).toThrow(/Invalid PORT/);
    expect(() => loadConfig({ PORT: "70000" })).toThrow(/Invalid PORT/);
    expect(() => loadConfig({ NODE_ENV: "staging" })).toThrow(/Invalid NODE_ENV/);
  });
});
