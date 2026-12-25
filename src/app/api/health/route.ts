import { apiError, apiSuccess } from "@/lib/api-response";
import { getHealthStatus } from "@/services/health.service";

export async function GET() {
  try {
    const health = getHealthStatus();
    return apiSuccess(health);
  } catch (error) {
    return apiError(error);
  }
}
