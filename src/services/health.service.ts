import "server-only";
import { APP_CONSTANTS } from "@/constants";
import { getServerEnv } from "@/config/env";
import type { HealthCheckPayload } from "@/types";

export function getHealthStatus(): HealthCheckPayload {
  const serverEnv = getServerEnv();

  return {
    status: "ok",
    environment: serverEnv.NODE_ENV,
    uptimeSeconds: Math.floor(process.uptime()),
    version: APP_CONSTANTS.VERSION,
  };
}
