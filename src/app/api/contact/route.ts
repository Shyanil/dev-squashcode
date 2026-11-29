/**
 * Contact page enquiries. Forwards to LEAD_WEBHOOK_URL (same hook as the hero lead form)
 * when it is set; otherwise the enquiry is only written to the server log.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (body.company_website) return Response.json({ ok: true }); // honeypot

  const lead = {
    type: "contact",
    name: clip(body.name, 120),
    email: clip(body.email, 160),
    phone: clip(body.phone, 30),
    service: clip(body.service, 80),
    budget: clip(body.budget, 40),
    message: clip(body.message, 4000),
    source: "contact-page",
    page: request.headers.get("referer") ?? null,
    receivedAt: new Date().toISOString(),
  };

  if (!lead.name) return Response.json({ ok: false, error: "Please tell us your name." }, { status: 422 });
  if (!EMAIL_RE.test(lead.email)) return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  if (lead.message.length < 5) return Response.json({ ok: false, error: "Please add a short message." }, { status: 422 });

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lead) });
      if (!res.ok) throw new Error(`webhook responded ${res.status}`);
    } catch (err) {
      console.error("[contact] webhook delivery failed", err);
      return Response.json({ ok: false, error: "Something went wrong. Please email us instead." }, { status: 502 });
    }
  } else {
    console.info("[contact] LEAD_WEBHOOK_URL not set; enquiry logged only:", lead);
  }
  return Response.json({ ok: true });
}
