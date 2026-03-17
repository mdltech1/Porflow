import nodemailer from "nodemailer"

interface EmailPayload {
  to: string
  subject: string
  html: string
}

function createTransporter() {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD

  if (!user || !pass) return null

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  })
}

export async function sendEmail({ to, subject, html }: EmailPayload) {
  const transporter = createTransporter()
  const fromName = process.env.EMAIL_FROM_NAME ?? "Portflow"
  const fromEmail = process.env.GMAIL_USER ?? "noreply@portflow.site"
  const from = `${fromName} <${fromEmail}>`

  if (!transporter) {
    // Fallback dev — log to console
    console.log("\n📧 [EMAIL — dev mode, not sent]")
    console.log(`To: ${to}`)
    console.log(`Subject: ${subject}`)
    console.log(`---\n${html.replace(/<[^>]+>/g, "")}\n---\n`)
    return { success: true }
  }

  try {
    await transporter.sendMail({ from, to, subject, html })
    return { success: true }
  } catch (err) {
    console.error("[sendEmail] Gmail SMTP error:", err)
    return { success: false, error: String(err) }
  }
}
