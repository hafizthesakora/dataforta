import nodemailer from "nodemailer";

export const runtime = "nodejs";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function esc(s = "") {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(req) {
  let data;
  try {
    data = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const {
    name = "",
    email = "",
    company = "",
    phone = "",
    service = "",
    message = "",
    // honeypot — real users leave this empty
    website = "",
  } = data || {};

  if (website) {
    // Silently accept bot submissions so they get no feedback.
    return Response.json({ ok: true });
  }

  if (!name.trim() || !email.trim() || !message.trim()) {
    return Response.json(
      { error: "Please fill in your name, email and message." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const host = process.env.SMTP_HOST || "mail.privateemail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO || "info@dataforta.com";

  if (!user || !pass) {
    return Response.json(
      {
        error:
          "Our contact system isn't fully configured yet. Please email info@dataforta.com directly.",
      },
      { status: 503 }
    );
  }

  const subject = `New enquiry — ${name}${company ? ` (${company})` : ""}`;
  const rows = [
    ["Name", name],
    ["Email", email],
    ["Company", company],
    ["Phone", phone],
    ["Service", service],
  ].filter(([, v]) => v && String(v).trim());

  const text =
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\nMessage:\n${message}\n`;

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#201a1d;max-width:560px">
      <h2 style="color:#8a2a3a;margin:0 0 16px">New website enquiry</h2>
      <table style="border-collapse:collapse;width:100%;margin-bottom:16px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#6a616a;white-space:nowrap;vertical-align:top"><strong>${esc(
                k
              )}</strong></td><td style="padding:6px 0">${esc(v)}</td></tr>`
          )
          .join("")}
      </table>
      <div style="padding:16px;background:#f5f3f1;border-radius:8px;white-space:pre-wrap">${esc(
        message
      )}</div>
      <p style="color:#9a9198;font-size:12px;margin-top:20px">Sent from the DataForta website contact form.</p>
    </div>`;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
    await transporter.sendMail({
      from: `"DataForta Website" <${user}>`,
      to,
      replyTo: `"${name}" <${email}>`,
      subject,
      text,
      html,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err);
    return Response.json(
      {
        error:
          "Sorry — we couldn't send your message. Please try again or email info@dataforta.com.",
      },
      { status: 500 }
    );
  }
}
