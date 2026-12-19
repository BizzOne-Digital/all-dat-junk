import { after } from "next/server";
import { json, parseFormRequest } from "@/lib/api";
import { quoteSchema, type QuoteData } from "@/lib/validation";
import { connectToDatabase } from "@/lib/mongodb";
import { QuoteRequest } from "@/models/QuoteRequest";
import { businessInbox, sendMail, type Row } from "@/lib/mailer";
import { getServiceBySlug } from "@/data/services";
import { business } from "@/data/business";

const SUCCESS =
  "Thank you for contacting All Dat Junk! Your quote request has been received. Our team will be in touch to discuss your service and scheduling.";

export async function POST(req: Request) {
  const parsed = await parseFormRequest<QuoteData>(req, quoteSchema, "quote");
  if (!parsed.ok) return parsed.response;
  if (parsed.spam) return json({ ok: true, message: SUCCESS }, 201);

  const { website: _w, startedAt: _s, ...data } = parsed.data;
  void _w;
  void _s;

  try {
    await connectToDatabase();
    await QuoteRequest.create({
      ...data,
      preferredDate: data.preferredDate ? new Date(`${data.preferredDate}T12:00:00Z`) : undefined,
    });
  } catch (err) {
    console.error("[api/quotes] Failed to save quote request:", (err as Error)?.name ?? "Error");
    return json(
      { ok: false, message: `We could not submit your request right now. Please try again, or call us at ${business.phoneShort}.` },
      500,
    );
  }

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

  // Emails run after the response is sent; failures are logged and never lose the saved request.
  after(async () => {
    await sendMail({
      to: businessInbox(),
      replyTo: data.email,
      subject: `New Quote Request: ${serviceTitle} - ${data.fullName}`,
      title: "New Quote Request",
      intro: "A new quote request was submitted on the website.",
      rows,
    });
    await sendMail({
      to: data.email,
      replyTo: businessInbox(),
      subject: "We received your quote request - All Dat Junk",
      title: `Thanks, ${data.fullName.split(" ")[0]}!`,
      intro:
        "Your quote request has been received. Our team will review the details and get in touch to discuss your service and scheduling. This is not a confirmed booking; availability and pricing will be confirmed with you directly. Here is a copy of what you sent:",
      rows,
    });
  });

  return json({ ok: true, message: SUCCESS }, 201);
}
