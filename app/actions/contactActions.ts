"use server";

export type ContactResult =
  | { success: true }
  | { success: false; error: string };

interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactMessage(
  payload: ContactPayload
): Promise<ContactResult> {
  const { name, email, subject, message } = payload;

  /* ── Server-side validation ─────────────────────────────── */
  if (!name?.trim()) return { success: false, error: "Name is required." };
  if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "A valid email address is required." };
  }
  if (!message?.trim() || message.trim().length < 10) {
    return { success: false, error: "Message must be at least 10 characters." };
  }

  const toEmail = process.env.CONTACT_TO_EMAIL ?? "charan.cvs@gmail.com";
  const resendKey = process.env.RESEND_API_KEY;

  /* ── Send via Resend if key is configured ───────────────── */
  if (resendKey) {
    try {
      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safeSubject = subject ? escapeHtml(subject) : null;
      const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: subject?.trim()
            ? `[Portfolio] ${subject.trim()}`
            : `[Portfolio] Message from ${name}`,
          html: `
            <p><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p>
            ${safeSubject ? `<p><strong>Subject:</strong> ${safeSubject}</p>` : ""}
            <hr />
            <p>${safeMessage}</p>
          `,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        console.error("[contactActions] Resend error:", body);
        return {
          success: false,
          error: "Failed to send message. Please try again later.",
        };
      }

      return { success: true };
    } catch (err) {
      console.error("[contactActions] Network error:", err);
      return {
        success: false,
        error: "A network error occurred. Please try again later.",
      };
    }
  }

  /* ── Dev fallback: log to console ─────────────────────────
     In production, set RESEND_API_KEY (or swap this block for
     another email provider). The form still returns success so
     dev testing flows correctly.
  ─────────────────────────────────────────────────────────── */
  console.info("[contactActions] DEV MODE — message received:", {
    name,
    email,
    subject,
    message,
  });

  return { success: true };
}
