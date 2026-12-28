import "server-only"
import nodemailer from "nodemailer"
import { Resend } from "resend"

interface EmailPayload {
  to: string
  subject: string
  html: string
  replyTo?: string
}

const FROM_NAME = process.env.EMAIL_FROM_NAME ?? "Portflow"

/** Resend si configuré, sinon Gmail SMTP, sinon affichage console en développement. */
export async function sendEmail({ to, subject, html, replyTo }: EmailPayload): Promise<boolean> {
  const { RESEND_API_KEY, RESEND_FROM_EMAIL, GMAIL_USER, GMAIL_APP_PASSWORD } = process.env

  try {
    if (RESEND_API_KEY && RESEND_FROM_EMAIL) {
      const from = RESEND_FROM_EMAIL.includes("<") ? RESEND_FROM_EMAIL : `${FROM_NAME} <${RESEND_FROM_EMAIL}>`
      const { error } = await new Resend(RESEND_API_KEY).emails.send({ from, to, subject, html, replyTo })
      if (error) throw new Error(error.message)
      return true
    }

    if (GMAIL_USER && GMAIL_APP_PASSWORD) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
      })
      await transporter.sendMail({ from: { name: FROM_NAME, address: GMAIL_USER }, to, subject, html, replyTo })
      return true
    }
  } catch (err) {
    console.error("[email] échec de l'envoi :", err)
    return false
  }

  if (process.env.NODE_ENV === "development") {
    // Les liens sont conservés pour pouvoir tester la réinitialisation en local.
    const text = html.replace(/<a [^>]*href="([^"]+)"[^>]*>/g, "[$1] ").replace(/<[^>]+>/g, "")
    console.log(`\n[email — dev, non envoyé] À : ${to}\nSujet : ${subject}\n${text.replace(/\n\s*\n+/g, "\n")}\n`)
    return true
  }

  // Ne jamais journaliser le contenu en production : il peut contenir un jeton.
  console.error("[email] aucun fournisseur configuré, message non envoyé")
  return false
}
