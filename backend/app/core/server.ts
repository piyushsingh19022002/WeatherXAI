import { createApp } from "./app.js";
import { loadConfig } from "./config.js";

const config = loadConfig();
const app = createApp(config);

const server = app.listen(config.port, () => {
  console.log(
    JSON.stringify({
      level: "info",
      service: config.serviceName,
      message: `Listening on port ${config.port}`,
      environment: config.nodeEnv,
    })
  );
});

function shutdown(signal: string): void {
  console.log(
    JSON.stringify({
      level: "info",
      service: config.serviceName,
      message: `Received ${signal}, shutting down cleanly`,
    })
  );
  server.close(() => {
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
