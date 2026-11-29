import "server-only";

export class ApiRequestError extends Error {
  status?: number;
  retryable?: boolean;

  constructor(message: string, status?: number, retryable = false) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.retryable = retryable;
  }
}

const REQUEST_TIMEOUT_MS = 10000;
const MAX_RETRIES = 2;
const RETRYABLE_STATUS_CODES = new Set([408, 429, 500, 502, 503, 504]);

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function shouldRetry(error: unknown, attempt: number, maxAttempts: number): boolean {
  if (attempt >= maxAttempts) {
    return false;
  }

  if (error instanceof ApiRequestError) {
    return error.retryable === true;
  }

  // Transport-level errors (fetch throws, timeouts, DNS failures) are retryable.
  return true;
}

export function getApiBaseUrl(): string {
  const baseUrl = process.env.DUMMYJSON_BASE_URL;

  if (!baseUrl) {
    throw new ApiRequestError("DUMMYJSON_BASE_URL is not configured.");
  }

  return baseUrl.replace(/\/$/, "");
}

export async function apiRequest<T>(
  path: string,
  searchParams?: Record<string, string | number | undefined>,
): Promise<T> {
  const url = new URL(`${getApiBaseUrl()}${path}`);

  Object.entries(searchParams ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  let lastError: unknown;
  const maxAttempts = MAX_RETRIES + 1;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    let response: Response;

    try {
      response = await fetch(url, {
        cache: "no-store",
        signal: controller.signal,
      });
    } catch (error) {
      clearTimeout(timeoutId);
      lastError = error;

      if (!shouldRetry(error, attempt, maxAttempts)) {
        throw new ApiRequestError(
          error instanceof Error
            ? `Could not reach the product API: ${error.message}`
            : "Could not reach the product API.",
        );
      }

      await sleep(200 * attempt);
      continue;
    }

    clearTimeout(timeoutId);

    if (!response.ok) {
      const statusError = new ApiRequestError(
        `Product API request failed with status ${response.status}.`,
        response.status,
        RETRYABLE_STATUS_CODES.has(response.status),
      );
      lastError = statusError;

      if (!shouldRetry(statusError, attempt, maxAttempts)) {
        throw statusError;
      }

      await sleep(200 * attempt);
      continue;
    }

    try {
      return (await response.json()) as T;
    } catch {
      throw new ApiRequestError("Product API returned invalid JSON.");
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new ApiRequestError("Product API request failed after retries.");
}
