"use client";

import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import type { ReactNode } from "react";

export function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
  className = "",
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="form-label">
        {label} {required && <span className="text-orange-dark" aria-hidden>*</span>}
        {!required && <span className="font-normal text-charcoal/55">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-charcoal/60">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700">
          <AlertCircle className="size-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
    </div>
  );
}

/** aria props wiring an input to its error/hint text. */
export function a11y(id: string, error?: string, hint?: boolean) {
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  } as const;
}

/** Hidden honeypot field: humans never see it, many bots fill it in. */
export function Honeypot({ register }: { register: () => object }) {
  return (
    <div aria-hidden className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register()} />
    </div>
  );
}

export function SubmitButton({ pending, label, pendingLabel }: { pending: boolean; label: string; pendingLabel: string }) {
  return (
    <button type="submit" disabled={pending} aria-disabled={pending} className="btn btn-primary w-full text-xl disabled:cursor-wait disabled:opacity-80 sm:w-auto sm:px-10">
      {pending ? (
        <>
          <Loader2 className="size-5 animate-spin" aria-hidden /> {pendingLabel}
        </>
      ) : (
        label
      )}
    </button>
  );
}

export function FormAlert({ kind, children }: { kind: "error" | "success"; children: ReactNode }) {
  const isError = kind === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex gap-3 border-l-4 p-4 ${isError ? "border-red-600 bg-red-50 text-red-900" : "border-gator bg-gator/10 text-ink"}`}
    >
      {isError ? <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden /> : <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-gator" aria-hidden />}
      <div>{children}</div>
    </div>
  );
}

type ApiResult = { ok: boolean; message?: string; fieldErrors?: Record<string, string> };

/** POST JSON to a form endpoint and normalize the result. Never caches. */
export async function postForm(url: string, body: unknown): Promise<ApiResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const data = (await res.json().catch(() => ({}))) as ApiResult;
    return { ok: res.ok && data.ok !== false, message: data.message, fieldErrors: data.fieldErrors };
  } catch {
    return { ok: false, message: "Network error. Please check your connection and try again." };
  }
}
