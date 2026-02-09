export async function createCheckout({ amount, currency, description, customerEmail }) {
  // Replace with Modem Pay API call.
  return {
    checkoutUrl: "https://pay.modempay.com/checkout/mock",
    reference: `MP-${Date.now()}`,
    amount,
    currency,
    description,
    customerEmail
  };
}

export function verifyWebhookSignature() {
  // Replace with Modem Pay webhook signature verification.
  return true;
}
