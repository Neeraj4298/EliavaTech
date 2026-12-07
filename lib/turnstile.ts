import { BUSINESS } from "@/content/site";

export type TurnstileFailure = "missing_token" | "rejected" | "unavailable";

export type TurnstileResult =
  | { ok: true }
  | { ok: false; reason: TurnstileFailure };

let warnedUnconfigured = false;

function cleanEnv(value: string | undefined): string {
  return (value ?? "").trim().replace(/^["']|["']$/g, "");
}

/** Local development and Vercel preview deployments do not show the widget. */
function isNonProductionEnvironment(): boolean {
  return (
    process.env.NODE_ENV !== "production" || process.env.VERCEL_ENV === "preview"
  );
}

/**
 * Verifies a Cloudflare Turnstile token on the server.
 *
 * Once TURNSTILE_SECRET_KEY is set, verification is mandatory in production:
 * - a missing token is rejected (a bot that skips the widget cannot just omit it),
 * - a Cloudflare error or timeout is rejected as "unavailable" so the visitor
 *   can retry, instead of silently letting the request through,
 * - an invalid token is rejected.
 *
 * Exceptions: if no secret is configured at all the check is skipped with a loud
 * warning (see /api/health), and local development / preview deployments skip it
 * because the widget is not shown there.
 */
export async function verifyTurnstile(
  token: string | undefined,
  ip: string
): Promise<TurnstileResult> {
  const secret = cleanEnv(
    process.env.TURNSTILE_SECRET_KEY || process.env.TURNSTILE_SECRET
  );

  if (!secret) {
    if (process.env.NODE_ENV === "production" && !warnedUnconfigured) {
      warnedUnconfigured = true;
      console.warn(
        "[turnstile] TURNSTILE_SECRET_KEY is not set: the spam check is DISABLED. Forms are protected only by rate limiting, validation and the honeypot."
      );
    }
    return { ok: true };
  }

  if (isNonProductionEnvironment()) return { ok: true };

  if (!token) return { ok: false, reason: "missing_token" };

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip !== "unknown") body.append("remoteip", ip);

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
        signal: AbortSignal.timeout(10_000),
      }
    );
    if (!res.ok) {
      console.error(`[turnstile] Cloudflare responded ${res.status}`);
      return { ok: false, reason: "unavailable" };
    }
    const data = (await res.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };
    if (!data.success) {
      console.warn("[turnstile] Verification rejected:", data["error-codes"]);
      return { ok: false, reason: "rejected" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[turnstile] Verification request failed:", err);
    return { ok: false, reason: "unavailable" };
  }
}

/** Visitor-facing message and HTTP status for a failed spam check. */
export function turnstileFailureResponse(reason: TurnstileFailure): {
  error: string;
  status: number;
} {
  switch (reason) {
    case "missing_token":
      return {
        error: `The spam check did not complete. Please wait for it to finish and try again. If it does not appear, message us on WhatsApp or email ${BUSINESS.email}.`,
        status: 400,
      };
    case "unavailable":
      return {
        error:
          "We could not run the spam check right now. Please try again in a moment.",
        status: 503,
      };
    default:
      return {
        error: "Spam protection check failed. Please refresh the page and try again.",
        status: 400,
      };
  }
}
