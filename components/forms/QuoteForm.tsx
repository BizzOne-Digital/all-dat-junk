"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteSchema, type QuoteData, type QuoteInput } from "@/lib/validation";
import { getServiceBySlug, services } from "@/data/services";
import { a11y, Field, FormAlert, Honeypot, postForm, SubmitButton } from "./fields";

export function QuoteForm() {
  const searchParams = useSearchParams();
  const preselected = getServiceBySlug(searchParams.get("service"))?.slug ?? "";
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput, unknown, QuoteData>({
    resolver: zodResolver(quoteSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      service: preselected as QuoteInput["service"],
      propertyType: "residential",
      serviceAddress: "",
      city: "",
      zipCode: "",
      preferredDate: "",
      projectDetails: "",
      website: "",
    },
  });

  useEffect(() => {
    setValue("startedAt", Date.now());
  }, [setValue]);

  // Keep the dropdown in sync if the user arrives from another service link.
  useEffect(() => {
    if (preselected) setValue("service", preselected as QuoteInput["service"]);
  }, [preselected, setValue]);

  useEffect(() => {
    if (success) successRef.current?.focus();
  }, [success]);

  const onSubmit = async (data: QuoteData) => {
    setServerError(null);
    const result = await postForm("/api/quotes", data);
    if (result.ok) {
      setSuccess(result.message ?? "Your quote request has been received.");
      reset();
      return;
    }
    if (result.fieldErrors) {
      for (const [k, v] of Object.entries(result.fieldErrors)) setError(k as keyof QuoteInput, { message: v });
    }
    // Entered data stays in the form so the user can simply retry.
    setServerError(result.message ?? "Something went wrong. Please try again.");
  };

  if (success) {
    return (
      <div ref={successRef} tabIndex={-1} className="outline-none">
        <FormAlert kind="success">
          <p className="font-display text-2xl font-extrabold italic uppercase">Booking Request Received</p>
          <p className="mt-1">{success}</p>
        </FormAlert>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-dark">
            Back to Home
          </Link>
          <button type="button" className="btn btn-primary" onClick={() => { setSuccess(null); setValue("startedAt", Date.now()); }}>
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-6 sm:grid-cols-2">
      <Honeypot register={() => register("website")} />

      <Field id="fullName" label="Full Name" required error={errors.fullName?.message}>
        <input {...a11y("fullName", errors.fullName?.message)} {...register("fullName")} autoComplete="name" className="form-input" />
      </Field>
      <Field id="email" label="Email Address" required error={errors.email?.message}>
        <input {...a11y("email", errors.email?.message)} {...register("email")} type="email" autoComplete="email" inputMode="email" className="form-input" />
      </Field>
      <Field id="phone" label="Phone Number" required error={errors.phone?.message}>
        <input {...a11y("phone", errors.phone?.message)} {...register("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="(985) 555-0123" className="form-input" />
      </Field>
      <Field id="service" label="Service Required" required error={errors.service?.message}>
        <select {...a11y("service", errors.service?.message)} {...register("service")} className="form-input">
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </Field>

      <fieldset className="sm:col-span-2">
        <legend className="form-label">
          Property Type <span className="text-orange-dark" aria-hidden>*</span>
        </legend>
        <div className="grid grid-cols-2 gap-3 sm:max-w-md">
          {(["residential", "commercial"] as const).map((v) => (
            <label
              key={v}
              className="flex min-h-12 cursor-pointer items-center gap-3 border-2 border-black/15 bg-white px-4 font-semibold capitalize text-ink has-[:checked]:border-orange has-[:checked]:bg-orange/10 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-orange/30"
            >
              <input type="radio" value={v} {...register("propertyType")} className="size-4 accent-[#F47721]" />
              {v}
            </label>
          ))}
        </div>
        {errors.propertyType && <p role="alert" className="mt-1.5 text-sm font-medium text-red-700">{errors.propertyType.message}</p>}
      </fieldset>

      <Field id="serviceAddress" label="Service Address" required error={errors.serviceAddress?.message} className="sm:col-span-2">
        <input {...a11y("serviceAddress", errors.serviceAddress?.message)} {...register("serviceAddress")} autoComplete="street-address" className="form-input" />
      </Field>
      <Field id="city" label="City" required error={errors.city?.message}>
        <input {...a11y("city", errors.city?.message)} {...register("city")} autoComplete="address-level2" className="form-input" />
      </Field>
      <Field id="zipCode" label="ZIP Code" required error={errors.zipCode?.message}>
        <input {...a11y("zipCode", errors.zipCode?.message)} {...register("zipCode")} autoComplete="postal-code" inputMode="numeric" maxLength={10} className="form-input" />
      </Field>
      <Field
        id="preferredDate"
        label="Preferred Service Date"
        error={errors.preferredDate?.message}
        hint="This is a preference only. We will confirm availability with you."
        className="sm:col-span-2 sm:max-w-sm"
      >
        <input {...a11y("preferredDate", errors.preferredDate?.message, true)} {...register("preferredDate")} type="date" min={today} className="form-input" />
      </Field>
      <Field
        id="projectDetails"
        label="Additional Project Details"
        required
        error={errors.projectDetails?.message}
        hint="What needs to go? Roughly how much? Any stairs, access, or timing notes?"
        className="sm:col-span-2"
      >
        <textarea {...a11y("projectDetails", errors.projectDetails?.message, true)} {...register("projectDetails")} rows={6} maxLength={3000} className="form-input resize-y" />
      </Field>

      {serverError && (
        <div className="sm:col-span-2">
          <FormAlert kind="error">{serverError}</FormAlert>
        </div>
      )}

      <div className="sm:col-span-2">
        <SubmitButton pending={isSubmitting} label="Submit My Booking Request" pendingLabel="Sending Request..." />
        <p className="mt-3 text-sm text-charcoal/60">
          We will contact you to confirm your booking, price, and time. We never share your information.
        </p>
      </div>
    </form>
  );
}
