import "server-only";
import type { ZodType } from "zod";
import { getClientIp, rateLimit } from "./rate-limit";

export const MAX_BODY_BYTES = 16 * 1024; // 16 KB is plenty for these forms
const MIN_FILL_MS = 3000; // humans take longer than 3s to fill a form

const noStore = { "Cache-Control": "no-store" };

export function json(body: unknown, status = 200, extra: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { ...noStore, ...extra } });
}

type Parsed<T> = { ok: true; data: T; spam: boolean } | { ok: false; response: Response };

/** Shared guardrails for form POST handlers: rate limit, size limit, JSON parse, Zod validation, spam checks. */
export async function parseFormRequest<T>(req: Request, schema: ZodType<T>, scope: string): Promise<Parsed<T>> {
  const limited = rateLimit(`${scope}:${getClientIp(req)}`, 5, 10 * 60 * 1000);
  if (!limited.ok) {
    return {
      ok: false,
      response: json(
        { ok: false, message: "Too many submissions. Please wait a few minutes and try again, or call us directly." },
        429,
        { "Retry-After": String(limited.retryAfter) },
      ),
    };
  }

  if (!req.headers.get("content-type")?.includes("application/json")) {
    return { ok: false, response: json({ ok: false, message: "Unsupported content type." }, 415) };
  }

  const declared = Number(req.headers.get("content-length") || 0);
  if (declared > MAX_BODY_BYTES) {
    return { ok: false, response: json({ ok: false, message: "Request is too large." }, 413) };
  }

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return { ok: false, response: json({ ok: false, message: "Invalid request." }, 400) };
  }
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return { ok: false, response: json({ ok: false, message: "Request is too large." }, 413) };
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return { ok: false, response: json({ ok: false, message: "Invalid request." }, 400) };
  }

  // Honeypot / timing check: pretend success so bots learn nothing.
  const b = body as { website?: unknown; startedAt?: unknown };
  const startedAt = Number(b?.startedAt);
  const tooFast = Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS;
  if ((typeof b?.website === "string" && b.website.length > 0) || tooFast) {
    return { ok: true, data: undefined as T, spam: true };
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      ok: false,
      response: json({ ok: false, message: "Please correct the highlighted fields.", fieldErrors }, 422),
    };
  }
  return { ok: true, data: result.data, spam: false };
}
