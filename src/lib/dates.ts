import { format } from "date-fns"
import { fr } from "date-fns/locale"

/**
 * Formate une date en UTC (heure de Dakar), quel que soit le fuseau de la machine.
 * Le serveur et le navigateur produisent ainsi le même texte, sans erreur d'hydratation.
 */
export function formatDate(value: Date | string, pattern: string): string {
  const date = new Date(value)
  const utc = new Date(
    date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(),
    date.getUTCHours(), date.getUTCMinutes(), date.getUTCSeconds()
  )
  return format(utc, pattern, { locale: fr })
}
