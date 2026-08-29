const EMAIL_TO = "hej@ystadhemservice.se";
const MAX_REQUEST_BYTES = 20_000;

function textField(form: FormData, name: string, maxLength: number) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character] ?? character);
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: "invalid_origin" }, { status: 403 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > MAX_REQUEST_BYTES) {
    return Response.json({ error: "request_too_large" }, { status: 413 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "invalid_form" }, { status: 400 });
  }

  // Quietly accept bot submissions caught by the honeypot without sending mail.
  if (textField(form, "website", 200)) {
    return Response.json({ ok: true });
  }

  const fields = {
    name: textField(form, "name", 120),
    phone: textField(form, "phone", 60),
    email: textField(form, "email", 254),
    address: textField(form, "address", 300),
    service: textField(form, "service", 120),
    size: textField(form, "size", 80),
    date: textField(form, "date", 40),
    frequency: textField(form, "frequency", 120),
    message: textField(form, "message", 3000),
    consent: textField(form, "consent", 20),
  };

  if (!fields.name || !fields.phone || !fields.email || !fields.address || !fields.service || !fields.size || !fields.date || !fields.frequency || !fields.consent) {
    return Response.json({ error: "missing_fields" }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return Response.json({ error: "invalid_email" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form email is not configured: RESEND_API_KEY is missing.");
    return Response.json({ error: "email_not_configured" }, { status: 503 });
  }

  const labels: Array<[string, string]> = [
    ["Namn", fields.name],
    ["Telefon", fields.phone],
    ["E-post", fields.email],
    ["Adress", fields.address],
    ["Tjänst", fields.service],
    ["Storlek", fields.size],
    ["Önskat datum", fields.date],
    ["Hur ofta", fields.frequency],
    ["Meddelande", fields.message || "–"],
  ];
  const text = labels.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `<h2>Ny offertförfrågan från webbplatsen</h2><table>${labels.map(([label, value]) => `<tr><th align="left" valign="top" style="padding:4px 16px 4px 0">${escapeHtml(label)}</th><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("")}</table>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
    },
    body: JSON.stringify({
      from: process.env.CONTACT_EMAIL_FROM || "Ystad Hemservice <hej@ystadhemservice.se>",
      to: [EMAIL_TO],
      reply_to: fields.email,
      subject: `Ny offertförfrågan – ${fields.name}`,
      text,
      html,
    }),
  });

  if (!response.ok) {
    console.error("Resend rejected the contact email.", response.status, await response.text());
    return Response.json({ error: "email_delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
