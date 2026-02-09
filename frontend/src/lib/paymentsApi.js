export async function createCheckoutSession({ apiUrl, bookId, amount, currency, email }) {
  const response = await fetch(`${apiUrl}/api/payments/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ bookId, amount, currency, email })
  });

  if (!response.ok) {
    throw new Error("Unable to create checkout");
  }

  return response.json();
}
