import "server-only"
import { escapeHtml } from "@/lib/html"

/** Toute valeur saisie par un visiteur doit passer par escapeHtml avant d'entrer ici. */
export function contactMessageEmail(input: {
  name: string; email: string; message: string; username: string; appUrl: string
}): string {
  const name = escapeHtml(input.name)
  const email = escapeHtml(input.email)
  const message = escapeHtml(input.message)
  const { username, appUrl } = input

  return `
  <div style="font-family: Inter, sans-serif; max-width: 560px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
    <div style="background: #4F46E5; padding: 24px 32px;">
      <p style="color: white; font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin: 0 0 4px;">Portflow</p>
      <h1 style="color: white; font-size: 20px; font-weight: 700; margin: 0;">Nouveau message reçu</h1>
    </div>
    <div style="padding: 32px;">
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 13px; width: 90px;">De</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827; font-size: 13px; font-weight: 600;">${name}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 13px;">Email</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-size: 13px;">
            <a href="mailto:${email}" style="color: #4F46E5;">${email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-size: 13px;">Portfolio</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827; font-size: 13px;">${username}</td>
        </tr>
      </table>
      <div style="background: #f9fafb; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
        <p style="color: #6b7280; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin: 0 0 10px;">Message</p>
        <p style="color: #111827; font-size: 14px; line-height: 1.7; margin: 0; white-space: pre-wrap;">${message}</p>
      </div>
      <a href="${appUrl}/dashboard/messages"
        style="display: inline-block; background: #4F46E5; color: white; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-size: 13px; font-weight: 600;">
        Voir dans le dashboard →
      </a>
    </div>
    <div style="padding: 16px 32px; background: #f9fafb; border-top: 1px solid #f3f4f6;">
      <p style="color: #9ca3af; font-size: 11px; margin: 0;">Vous pouvez répondre directement à cet email pour contacter ${name}.</p>
    </div>
  </div>
`
}

export function passwordResetEmail({ appUrl, resetUrl }: { appUrl: string; resetUrl: string }): string {
  return `
  <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; background: #0F0F13; color: #fff; border-radius: 16px; padding: 40px;">
    <div style="text-align: center; margin-bottom: 32px;">
      <img src="${appUrl}/logo-email.svg" width="120" height="32" alt="Portflow" style="display:inline-block;" />
    </div>
    <h1 style="font-size: 22px; font-weight: bold; color: white; margin-bottom: 12px;">
      Réinitialisation du mot de passe
    </h1>
    <p style="color: rgba(255,255,255,0.6); font-size: 15px; line-height: 1.6; margin-bottom: 28px;">
      Vous avez demandé à réinitialiser votre mot de passe. Cliquez sur le bouton ci-dessous pour continuer.
      Ce lien expire dans <strong style="color: white;">1 heure</strong>.
    </p>
    <a href="${resetUrl}"
      style="display: block; text-align: center; background: #4F46E5; color: white; text-decoration: none;
             font-weight: 600; font-size: 15px; padding: 14px 24px; border-radius: 12px; margin-bottom: 24px;">
      Réinitialiser mon mot de passe
    </a>
    <p style="color: rgba(255,255,255,0.3); font-size: 13px; text-align: center;">
      Si vous n'avez pas fait cette demande, ignorez cet email. Votre mot de passe ne sera pas modifié.
    </p>
    <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.08); margin: 24px 0;" />
    <p style="color: rgba(255,255,255,0.2); font-size: 12px; text-align: center;">
      © ${new Date().getFullYear()} Portflow · <a href="${appUrl}" style="color: rgba(255,255,255,0.3);">${appUrl}</a>
    </p>
  </div>
`
}
