export type PlanInterval = "monthly" | "yearly";

const PAYTECH_BASE_URL = "https://paytech.sn/api/payment/request-payment";

export const PAYTECH_PLANS = {
  monthly: { amount: 5900, label: "Portflow Pro — Mensuel" },
  yearly: { amount: 55000, label: "Portflow Pro — Annuel" },
};

export async function createPayTechInvoice(opts: {
  interval: PlanInterval;
  userId: string;
  successUrl: string;
  cancelUrl: string;
}) {
  const plan = PAYTECH_PLANS[opts.interval];
  
  const body = {
    item_name: plan.label,
    item_price: plan.amount,
    currency: "XOF",
    ref_command: `${opts.userId}_${Date.now()}`,
    command_name: `Abonnement Portflow Pro ${opts.interval === "yearly" ? "Annuel" : "Mensuel"}`,
    env: process.env.PAYTECH_MODE === "live" ? "live" : "test",
    ipn_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/paytech`,
    success_url: opts.successUrl,
    cancel_url: opts.cancelUrl,
    custom_field: JSON.stringify({
      userId: opts.userId,
      interval: opts.interval,
    }),
  };

  const response = await fetch(PAYTECH_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "API_KEY": process.env.PAYTECH_API_KEY!,
      "API_SECRET": process.env.PAYTECH_API_SECRET!,
    },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (data.success !== 1) {
    throw new Error(data.errors?.[0] || data.message || "Erreur PayTech SN");
  }

  return { 
    token: data.token, 
    redirectUrl: data.redirect_url 
  };
}
