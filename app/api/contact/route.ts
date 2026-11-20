import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// nodemailer needs Node APIs (sockets), not the edge runtime.
export const runtime = "nodejs";

// Where messages get delivered.
const TO_EMAIL = "peteradedokun167@gmail.com";

const MAX = { name: 120, email: 200, subject: 160, message: 5000 } as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const name = clean(data.name);
  const email = clean(data.email);
  const subject = clean(data.subject);
  const message = clean(data.message);

  // Honeypot — bots fill hidden fields, humans don't. Silently accept and drop.
  if (clean(data.company)) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !subject || !message) {
    return NextResponse.json(
      { error: "All fields are required." },
      { status: 400 }
    );
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (
    name.length > MAX.name ||
    email.length > MAX.email ||
    subject.length > MAX.subject ||
    message.length > MAX.message
  ) {
    return NextResponse.json(
      { error: "One or more fields are too long." },
      { status: 400 }
    );
  }

  // A Gmail account (ideally one used only for this) and its App Password.
  // See .env.example. Without them the form opens the visitor's email app.
  const gmailUser = process.env.GMAIL_USER;
  const gmailPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!gmailUser || !gmailPassword) {
    console.error("GMAIL_USER or GMAIL_APP_PASSWORD is not set");
    return NextResponse.json(
      { error: "Email service is not configured.", code: "not_configured" },
      { status: 503 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: gmailUser, pass: gmailPassword },
  });

  try {
    await transporter.sendMail({
      // Gmail only sends as the signed-in account; the visitor goes in Reply-To.
      from: { name: "Portfolio Contact", address: gmailUser },
      to: TO_EMAIL,
      replyTo: { name, address: email },
      subject: `Portfolio inquiry: ${subject}`,
      text: `New message from your portfolio contact form\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family: system-ui, sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin: 0 0 16px;">New portfolio inquiry</h2>
          <p style="margin: 0 0 4px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 0 0 4px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    // Wrong App Password, Gmail limits, network: the form falls back to the
    // visitor's email app on this code.
    console.error("Gmail send failed:", err);
    return NextResponse.json(
      { error: "Could not send message. Please email directly.", code: "send_failed" },
      { status: 502 }
    );
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
