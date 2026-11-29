import { NextResponse } from "next/server";

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

const DEFAULT_API_HEADERS: Record<string, string> = {
  "Cache-Control": "private, no-store, no-cache, must-revalidate",
  "X-Content-Type-Options": "nosniff",
};

export function ok<T>(
  data: T,
  status = 200,
  extraHeaders?: Record<string, string>,
): NextResponse<ApiSuccess<T>> {
  return NextResponse.json(
    { success: true, data },
    { status, headers: { ...DEFAULT_API_HEADERS, ...extraHeaders } },
  );
}

export function err(
  message: string,
  status = 500,
  extraHeaders?: Record<string, string>,
): NextResponse<ApiError> {
  return NextResponse.json(
    { success: false, error: message },
    { status, headers: { ...DEFAULT_API_HEADERS, ...extraHeaders } },
  );
}

/** Re-throws internal Next.js 16 prerender/router bailout signals inside route catch blocks. */
export function rethrowNextControlFlow(error: unknown): void {
  if (typeof error === "object" && error !== null && "digest" in error) {
    const digest = (error as { digest?: unknown }).digest;
    if (typeof digest === "string" && digest.startsWith("NEXT_")) {
      throw error;
    }
  }
}
