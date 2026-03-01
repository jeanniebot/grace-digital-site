import { NextResponse } from "next/server";

const webhook = process.env.NOTIFICATION_WEBHOOK_URL;
const contactTo = process.env.CONTACT_EMAIL_TO;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const payload = {
      type: "contact",
      to: contactTo,
      submittedAt: new Date().toISOString(),
      data: {
        name: body.name,
        practice: body.practice,
        email: body.email,
        phone: body.phone,
        message: body.message,
      },
    };

    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
