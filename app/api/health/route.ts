import { NextResponse } from "next/server";

function hasEnv(key: string): boolean {
  return Boolean((process.env[key] ?? "").trim());
}

/**
 * Operational readiness & configuration health endpoint (`/api/health`).
 * Reports boolean readiness flags only — never exposes secret values.
 */
export async function GET() {
  const checks = {
    databaseConfigured: hasEnv("DATABASE_URL"),
    emailConfigured:
      hasEnv("GMAIL_APP_PASSWORD") ||
      hasEnv("SMTP_PASS") ||
      hasEnv("RESEND_API_KEY"),
    googleCalendarConfigured:
      hasEnv("GOOGLE_CLIENT_ID") &&
      hasEnv("GOOGLE_CLIENT_SECRET") &&
      hasEnv("GOOGLE_REFRESH_TOKEN"),
    geminiConfigured: hasEnv("GEMINI_API_KEY"),
    turnstileConfigured: hasEnv("TURNSTILE_SECRET_KEY"),
    redisRateLimitConfigured:
      hasEnv("UPSTASH_REDIS_REST_URL") && hasEnv("UPSTASH_REDIS_REST_TOKEN"),
  };

  return NextResponse.json(
    {
      ok: true,
      status: "healthy",
      timestamp: new Date().toISOString(),
      checks,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
