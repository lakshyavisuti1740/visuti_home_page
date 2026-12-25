import { NextResponse } from "next/server";
import type { ApiResponse } from "@/types";
import { AppError, getErrorMessage } from "@/lib/errors";

export function apiSuccess<TData>(data: TData, status = 200) {
  const body: ApiResponse<TData> = {
    success: true,
    data,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(body, { status });
}

export function apiError(error: unknown, fallbackStatus = 500) {
  const status = error instanceof AppError ? error.statusCode : fallbackStatus;
  const code = error instanceof AppError ? error.code : "INTERNAL_SERVER_ERROR";
  const details = error instanceof AppError ? error.details : undefined;

  const body: ApiResponse<never> = {
    success: false,
    error: {
      code,
      message: getErrorMessage(error),
      ...(process.env.NODE_ENV !== "production" && details !== undefined ? { details } : {}),
    },
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(body, { status });
}
