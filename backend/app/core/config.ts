export type NodeEnvironment = "development" | "test" | "production";

export interface AppConfig {
  readonly serviceName: string;
  readonly apiVersion: string;
  readonly port: number;
  readonly nodeEnv: NodeEnvironment;
  readonly corsOrigin: string;
  readonly jsonBodyLimit: string;
}

function parsePort(rawPort: string | undefined): number {
  if (rawPort === undefined || rawPort.trim() === "") {
    return 4000;
  }

  const parsed = Number(rawPort);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(
      `Invalid PORT environment variable: "${rawPort}". Expected an integer between 1 and 65535.`
    );
  }

  return parsed;
}

function parseNodeEnv(rawEnv: string | undefined): NodeEnvironment {
  if (rawEnv === undefined || rawEnv.trim() === "") {
    return "development";
  }

  if (rawEnv === "development" || rawEnv === "test" || rawEnv === "production") {
    return rawEnv;
  }

  throw new Error(
    `Invalid NODE_ENV environment variable: "${rawEnv}". Expected "development", "test", or "production".`
  );
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  return {
    serviceName: "weatherxai-backend",
    apiVersion: "1",
    port: parsePort(env.PORT),
    nodeEnv: parseNodeEnv(env.NODE_ENV),
    corsOrigin: env.CORS_ORIGIN?.trim() || "http://localhost:5173",
    jsonBodyLimit: "100kb",
  };
}
