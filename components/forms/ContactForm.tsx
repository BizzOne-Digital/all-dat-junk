"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactData, type ContactInput } from "@/lib/validation";
import { a11y, Field, FormAlert, Honeypot, postForm, SubmitButton } from "./fields";

export function ContactForm() {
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
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { fullName: "", email: "", phone: "", subject: "", message: "", website: "" },
  });

  useEffect(() => {
    setValue("startedAt", Date.now());
  }, [setValue]);

  useEffect(() => {
    if (success) successRef.current?.focus();
  }, [success]);

  const onSubmit = async (data: ContactData) => {
    setServerError(null);
    const result = await postForm("/api/contact", data);
    if (result.ok) {
      setSuccess(result.message ?? "Your message has been received.");
      reset();
      return;
    }
    if (result.fieldErrors) {
      for (const [k, v] of Object.entries(result.fieldErrors)) setError(k as keyof ContactInput, { message: v });
    }
    setServerError(result.message ?? "Something went wrong. Please try again.");
  };

  if (success) {
    return (
      <div ref={successRef} tabIndex={-1} className="outline-none">
        <FormAlert kind="success">
          <p className="font-display text-2xl font-extrabold italic uppercase">Message Sent</p>
          <p className="mt-1">{success}</p>
        </FormAlert>
        <button type="button" className="btn btn-dark mt-6" onClick={() => { setSuccess(null); setValue("startedAt", Date.now()); }}>
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-6 sm:grid-cols-2">
      <Honeypot register={() => register("website")} />
      <Field id="c-fullName" label="Full Name" required error={errors.fullName?.message}>
        <input {...a11y("c-fullName", errors.fullName?.message)} {...register("fullName")} autoComplete="name" className="form-input" />
      </Field>
      <Field id="c-email" label="Email Address" required error={errors.email?.message}>
        <input {...a11y("c-email", errors.email?.message)} {...register("email")} type="email" autoComplete="email" inputMode="email" className="form-input" />
      </Field>
      <Field id="c-phone" label="Phone Number" required error={errors.phone?.message}>
        <input {...a11y("c-phone", errors.phone?.message)} {...register("phone")} type="tel" autoComplete="tel" inputMode="tel" className="form-input" />
      </Field>
      <Field id="c-subject" label="Subject" required error={errors.subject?.message}>
        <input {...a11y("c-subject", errors.subject?.message)} {...register("subject")} className="form-input" />
      </Field>
      <Field id="c-message" label="Message" required error={errors.message?.message} className="sm:col-span-2">
        <textarea {...a11y("c-message", errors.message?.message)} {...register("message")} rows={6} maxLength={3000} className="form-input resize-y" />
      </Field>
      {serverError && (
        <div className="sm:col-span-2">
          <FormAlert kind="error">{serverError}</FormAlert>
        </div>
      )}
      <div className="sm:col-span-2">
        <SubmitButton pending={isSubmitting} label="Send Message" pendingLabel="Sending..." />
      </div>
    </form>
  );
}
