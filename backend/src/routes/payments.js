import { Router } from "express";
import { ID } from "appwrite";
import { databases } from "../lib/appwrite.js";
import { createCheckout, verifyWebhookSignature } from "../lib/modempay.js";

const router = Router();

router.post("/payments/checkout", async (req, res) => {
  try {
    const { bookId, amount, currency, email } = req.body;

    if (!bookId || !amount || !currency) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const checkout = await createCheckout({
      amount,
      currency,
      description: `Book purchase ${bookId}`,
      customerEmail: email
    });

    return res.json({ checkoutUrl: checkout.checkoutUrl, reference: checkout.reference });
  } catch (error) {
    return res.status(500).json({ error: "Unable to create checkout" });
  }
});

router.post("/payments/webhook", async (req, res) => {
  try {
    const valid = verifyWebhookSignature(req);
    if (!valid) {
      return res.status(401).json({ error: "Invalid webhook signature" });
    }

    const event = req.body;
    const status = event.status || "paid";
    const bookId = event.metadata?.bookId;
    const userId = event.metadata?.userId;
    const amount = event.amount;
    const currency = event.currency || "GMD";

    if (!bookId || !userId) {
      return res.status(400).json({ error: "Missing metadata" });
    }

    await databases.createDocument(
      process.env.APPWRITE_DATABASE_ID,
      process.env.APPWRITE_ORDERS_ID,
      ID.unique(),
      {
        userId,
        bookId,
        amount,
        currency,
        status,
        paymentRef: event.reference || "modempay"
      }
    );

    if (status === "paid") {
      await databases.createDocument(
        process.env.APPWRITE_DATABASE_ID,
        process.env.APPWRITE_ENTITLEMENTS_ID,
        ID.unique(),
        {
          userId,
          bookId,
          grantedAt: new Date().toISOString()
        }
      );
    }

    return res.json({ received: true });
  } catch (error) {
    return res.status(500).json({ error: "Webhook processing failed" });
  }
});

export default router;
