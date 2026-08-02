const GATEWAY_URL = "https://connector-gateway.lovable.dev/resend";

export const NOTIFY_EMAIL = "cameronjake73@gmail.com";

function row(label: string, value?: string) {
  if (!value) return "";
  return `<tr><td style="padding:6px 12px 6px 0;color:#64748b;font:600 12px/1.4 -apple-system,Segoe UI,sans-serif;white-space:nowrap;vertical-align:top">${escapeHtml(
    label
  )}</td><td style="padding:6px 0;color:#0f172a;font:400 14px/1.5 -apple-system,Segoe UI,sans-serif">${escapeHtml(
    value
  ).replace(/\n/g, "<br/>")}</td></tr>`;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildHtml(title: string, fields: [string, string | undefined][]) {
  return `<div style="background:#f8fafc;padding:24px"><div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;padding:24px;border:1px solid #e2e8f0">
<h1 style="margin:0 0 16px;font:700 20px/1.2 -apple-system,Segoe UI,sans-serif;color:#0f172a">${escapeHtml(title)}</h1>
<table style="border-collapse:collapse;width:100%">${fields.map(([l, v]) => row(l, v)).join("")}</table>
</div></div>`;
}

export function stamp() {
  const now = new Date();
  const fmt = (opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", ...opts }).format(now);
  return {
    date: fmt({ day: "2-digit", month: "long", year: "numeric" }),
    time: fmt({ hour: "2-digit", minute: "2-digit" }) + " (UK time)",
  };
}

export async function sendMail({
  subject,
  html,
  replyTo,
}: {
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const resendKey = process.env["RESEND_API_KEY"];
  if (!lovableKey) throw new Error("LOVABLE_API_KEY is not configured");
  if (!resendKey) throw new Error("Email is not connected yet (RESEND_API_KEY missing)");

  const from = process.env["RESEND_FROM"] || "Clean Space UK <onboarding@resend.dev>";

  const res = await fetch(`${GATEWAY_URL}/emails`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": resendKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [NOTIFY_EMAIL],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`Resend request failed [${res.status}]: ${body}`);
    throw new Error(`Email send failed [${res.status}]: ${body}`);
  }

  return { ok: true as const };
}
