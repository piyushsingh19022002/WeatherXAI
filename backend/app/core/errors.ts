import type { NextFunction, Request, Response } from "express";
import type { NodeEnvironment } from "./config.js";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(
    statusCode: number,
    code: string,
    message: string,
    isOperational = true
  ) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = isOperational;
  }
}

interface ErrorEnvelope {
  error: {
    code: string;
    message: string;
    requestId: string;
  };
}

function getRequestId(res: Response): string {
  const id = res.locals.requestId;
  return typeof id === "string" ? id : "unknown";
}

export function notFoundHandler(req: Request, res: Response): void {
  const body: ErrorEnvelope = {
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.path} not found`,
      requestId: getRequestId(res),
    },
  };
  res.status(404).json(body);
}

export function createErrorHandler(nodeEnv: NodeEnvironment) {
  return (
    err: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
  ): void => {
    void _next;
    const requestId = getRequestId(res);

    if (err instanceof AppError) {
      const body: ErrorEnvelope = {
        error: {
          code: err.code,
          message: err.message,
          requestId,
        },
      };
      res.status(err.statusCode).json(body);
      return;
    }

    if (err instanceof SyntaxError && "status" in err && err.status === 400) {
      const body: ErrorEnvelope = {
        error: {
          code: "INVALID_JSON",
          message: "Malformed JSON request body",
          requestId,
        },
      };
      res.status(400).json(body);
      return;
    }

    const message =
      nodeEnv === "production"
        ? "Internal server error"
        : err instanceof Error
          ? err.message
          : "Internal server error";

    if (nodeEnv !== "test") {
      console.error(
        JSON.stringify({
          level: "error",
          service: "weatherxai-backend",
          requestId,
          message: err instanceof Error ? err.message : "Unknown error",
        })
      );
    }

    const body: ErrorEnvelope = {
      error: {
        code: "INTERNAL_ERROR",
        message,
        requestId,
      },
    };
    res.status(500).json(body);
  };
}
