import { json, parseFormRequest } from "@/lib/api";
import { contactSchema, type ContactData } from "@/lib/validation";
import { businessInbox, sendMail } from "@/lib/mailer";
import { business } from "@/data/business";

const SUCCESS = "Thanks for reaching out to All Dat Junk! Your message has been received and our team will get back to you soon.";

export async function POST(req: Request) {
  const parsed = await parseFormRequest<ContactData>(req, contactSchema, "contact");
  if (!parsed.ok) return parsed.response;
  if (parsed.spam) return json({ ok: true, message: SUCCESS }, 201);

  const data = parsed.data;
  const rows: [string, string][] = [
    ["Full Name", data.fullName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Subject", data.subject],
    ["Message", data.message],
  ];

  const delivered = await sendMail({
    to: businessInbox(),
    replyTo: data.email,
    subject: `New Website Message: ${data.subject}`,
    title: "New Contact Message",
    intro: "A new message was submitted through the website contact form. Reply to this email to reach the sender.",
    rows,
  });

  if (!delivered) {
    return json(
      { ok: false, message: `We could not send your message right now. Please try again, or call us at ${business.phoneShort}.` },
      500,
    );
  }

  // Confirmation to the sender (awaited so serverless hosting does not cut it off).
  await sendMail({
    to: data.email,
    replyTo: businessInbox(),
    subject: "We received your message - All Dat Junk",
    title: `Thanks, ${data.fullName.split(" ")[0]}!`,
    intro: "Your message has been received. Our team will get back to you soon. Here is a copy of what you sent:",
    rows,
  });

  return json({ ok: true, message: SUCCESS }, 201);
}
