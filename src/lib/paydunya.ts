// PayDunya client — server-only, ne jamais importer côté client

export type PlanInterval = "monthly" | "yearly"

const BASE_URL = {
  test: "https://app.paydunya.com/sandbox-api/v1",
  live: "https://app.paydunya.com/api/v1",
}

// Tarifs en FCFA (XOF)
export const PAYDUNYA_PLANS = {
  monthly: { amount: 5900,  label: "Portflow Pro — Mensuel",  description: "5 900 FCFA/mois" },
  yearly:  { amount: 55000, label: "Portflow Pro — Annuel",   description: "55 000 FCFA/an" },
}

function getMode() {
  return (process.env.PAYDUNYA_MODE ?? "test") as "test" | "live"
}

function getHeaders() {
  return {
    "PAYDUNYA-MASTER-KEY": process.env.PAYDUNYA_MASTER_KEY!,
    "PAYDUNYA-PRIVATE-KEY": process.env.PAYDUNYA_PRIVATE_KEY!,
    "PAYDUNYA-TOKEN": process.env.PAYDUNYA_TOKEN!,
    "Content-Type": "application/json",
  }
}

export async function createInvoice(opts: {
  interval: PlanInterval
  userId: string
  returnUrl: string
  cancelUrl: string
  callbackUrl: string
}) {
  const plan = PAYDUNYA_PLANS[opts.interval]
  const baseUrl = BASE_URL[getMode()]

  const body = {
    invoice: {
      items: {
        item_0: {
          name: plan.label,
          quantity: 1,
          unit_price: String(plan.amount),
          total_price: String(plan.amount),
          description: plan.description,
        },
      },
      total_amount: plan.amount,
      description: plan.label,
    },
    store: { name: "Portflow" },
    actions: {
      cancel_url: opts.cancelUrl,
      return_url: opts.returnUrl,
      callback_url: opts.callbackUrl,
    },
    custom_data: {
      userId: opts.userId,
      interval: opts.interval,
    },
  }

  const res = await fetch(`${baseUrl}/checkout-invoice/create`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(body),
  })

  const data = await res.json()
  if (data.response_code !== "00") {
    throw new Error(data.response_text ?? "PayDunya: impossible de créer la facture")
  }

  return { token: data.token as string, invoiceUrl: data.invoice_url as string }
}

export async function confirmInvoice(token: string) {
  const baseUrl = BASE_URL[getMode()]
  const res = await fetch(`${baseUrl}/checkout-invoice/confirm/${token}`, {
    headers: getHeaders(),
  })
  return res.json()
}
