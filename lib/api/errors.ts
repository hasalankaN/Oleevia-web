import axios from "axios";

import type { ApiErrorCode, ApiErrorPayload } from "@/types/api";

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: ApiErrorCode;
  public readonly details?: string[];

  constructor(
    message: string,
    status: number,
    code: ApiErrorCode = "UNKNOWN",
    details?: string[]
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }

  get isUnauthorized(): boolean {
    return this.status === 401 || this.code === "UNAUTHORIZED";
  }

  get isForbidden(): boolean {
    return this.status === 403 || this.code === "FORBIDDEN";
  }

  get isNotFound(): boolean {
    return this.status === 404 || this.code === "NOT_FOUND";
  }

  get isConflict(): boolean {
    return this.status === 409 || this.code === "CONFLICT";
  }

  get isRateLimited(): boolean {
    return this.status === 429 || this.code === "TOO_MANY_REQUESTS";
  }

  get isValidationError(): boolean {
    return (
      this.status === 400 &&
      (this.message === "Validation failed" || Boolean(this.details?.length))
    );
  }
}

function isApiErrorPayload(value: unknown): value is Partial<ApiErrorPayload> {
  return typeof value === "object" && value !== null;
}

export function parseApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 0;
    const data: unknown = error.response?.data;

    if (!error.response) {
      return new ApiError(
        "Unable to reach the server. Please check your connection and try again.",
        0,
        "NETWORK_ERROR"
      );
    }

    if (isApiErrorPayload(data)) {
      const code =
        typeof data.code === "string"
          ? (data.code as ApiErrorCode)
          : status === 429
            ? "TOO_MANY_REQUESTS"
            : status === 401
              ? "UNAUTHORIZED"
              : status === 403
                ? "FORBIDDEN"
                : status === 404
                  ? "NOT_FOUND"
                  : status === 409
                    ? "CONFLICT"
                    : status === 400
                      ? "BAD_REQUEST"
                      : "UNKNOWN";

      const message =
        typeof data.error === "string" && data.error.trim().length > 0
          ? data.error
          : status === 429
            ? "Too many requests. Please wait a moment and try again."
            : error.message || "Something went wrong.";

      const details = Array.isArray(data.details)
        ? data.details.filter((d): d is string => typeof d === "string")
        : undefined;

      return new ApiError(message, status, code, details);
    }

    if (status === 429) {
      return new ApiError(
        "Too many requests. Please wait a moment and try again.",
        429,
        "TOO_MANY_REQUESTS"
      );
    }

    return new ApiError(error.message || "Request failed.", status, "UNKNOWN");
  }

  if (error instanceof Error) {
    return new ApiError(error.message, 0, "UNKNOWN");
  }

  return new ApiError("An unexpected error occurred.", 0, "UNKNOWN");
}

export function getApiErrorMessage(error: unknown): string {
  const apiError = parseApiError(error);

  if (apiError.details && apiError.details.length > 0) {
    return `${apiError.message}: ${apiError.details.join(", ")}`;
  }

  return apiError.message;
}
