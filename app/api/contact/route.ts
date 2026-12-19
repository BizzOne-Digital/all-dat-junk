import { after } from "next/server";
import { json, parseFormRequest } from "@/lib/api";
import { contactSchema, type ContactData } from "@/lib/validation";
import { connectToDatabase } from "@/lib/mongodb";
import { ContactMessage } from "@/models/ContactMessage";
import { businessInbox, sendMail } from "@/lib/mailer";
import { business } from "@/data/business";

const SUCCESS = "Thanks for reaching out to All Dat Junk! Your message has been received and our team will get back to you soon.";

export async function POST(req: Request) {
  const parsed = await parseFormRequest<ContactData>(req, contactSchema, "contact");
  if (!parsed.ok) return parsed.response;
  if (parsed.spam) return json({ ok: true, message: SUCCESS }, 201);

  const { website: _w, startedAt: _s, ...data } = parsed.data;
  void _w;
  void _s;

  try {
    await connectToDatabase();
    await ContactMessage.create(data);
  } catch (err) {
    console.error("[api/contact] Failed to save contact message:", (err as Error)?.name ?? "Error");
    return json(
      { ok: false, message: `We could not send your message right now. Please try again, or call us at ${business.phoneShort}.` },
      500,
    );
  }

  after(async () => {
    await sendMail({
      to: businessInbox(),
      replyTo: data.email,
      subject: `New Website Message: ${data.subject}`,
      title: "New Contact Message",
      intro: "A new message was submitted through the website contact form.",
      rows: [
        ["Full Name", data.fullName],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Subject", data.subject],
        ["Message", data.message],
      ],
    });
  });

  return json({ ok: true, message: SUCCESS }, 201);
}
