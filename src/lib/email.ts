/**
 * Email helper — uses Resend API if RESEND_API_KEY is set,
 * otherwise logs to console (development mode).
 */

interface EmailPayload {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailPayload) {
  const apiKey = process.env.RESEND_API_KEY
  const fromEmail = process.env.EMAIL_FROM ?? "Portflow <noreply@portflow.site>"

  if (!apiKey) {
    // Development fallback — log to console
    console.log("\n📧 [EMAIL — dev mode, not sent]")
    console.log(`To: ${to}`)
    console.log(`Subject: ${subject}`)
    console.log(`---\n${html.replace(/<[^>]+>/g, "")}\n---\n`)
    return { success: true }
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: fromEmail, to, subject, html }),
  })

  if (!res.ok) {
    const err = await res.text()
    console.error("[sendEmail] Resend error:", err)
    return { success: false, error: err }
  }

  return { success: true }
}
