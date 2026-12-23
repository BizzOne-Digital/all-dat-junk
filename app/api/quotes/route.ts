import { json, parseFormRequest } from "@/lib/api";
import { quoteSchema, type QuoteData } from "@/lib/validation";
import { businessInbox, sendMail, type Row } from "@/lib/mailer";
import { getServiceBySlug } from "@/data/services";
import { business } from "@/data/business";

const SUCCESS =
  "Thank you for contacting All Dat Junk! Your booking request has been received. Our team will be in touch to confirm your service and scheduling.";

export async function POST(req: Request) {
  const parsed = await parseFormRequest<QuoteData>(req, quoteSchema, "quote");
  if (!parsed.ok) return parsed.response;
  if (parsed.spam) return json({ ok: true, message: SUCCESS }, 201);

  const data = parsed.data;
  const serviceTitle = getServiceBySlug(data.service)?.title ?? data.service;
  const rows: Row[] = [
    ["Full Name", data.fullName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Service", serviceTitle],
    ["Property Type", data.propertyType === "commercial" ? "Commercial" : "Residential"],
    ["Service Address", data.serviceAddress],
    ["City", data.city],
    ["ZIP Code", data.zipCode],
    ["Preferred Date", data.preferredDate || "Not specified"],
    ["Project Details", data.projectDetails],
  ];

  // The business email is the record of the booking, so success is only reported once it is delivered.
  const delivered = await sendMail({
    to: businessInbox(),
    replyTo: data.email,
    subject: `New Booking Request: ${serviceTitle} - ${data.fullName}`,
    title: "New Booking Request",
    intro: "A new booking request was submitted on the website. Reply to this email to reach the customer.",
    rows,
  });

  if (!delivered) {
    return json(
      { ok: false, message: `We could not submit your request right now. Please try again, or call us at ${business.phoneShort}.` },
      500,
    );
  }

  // Customer acknowledgment is awaited: background work can be cut off on serverless hosting.
  // A failure here is logged but does not fail the booking, since the business already has it.
  await sendMail({
    to: data.email,
    replyTo: businessInbox(),
    subject: "We received your booking request - All Dat Junk",
    title: `Thanks, ${data.fullName.split(" ")[0]}!`,
    intro:
      "Your booking request has been received. Our team will review the details and contact you to confirm availability, pricing, and timing. Here is a copy of what you sent:",
    rows,
  });

  return json({ ok: true, message: SUCCESS }, 201);
}
