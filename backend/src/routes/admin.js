import { Router } from "express";
import { databases } from "../lib/appwrite.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.post("/admin/review/approve", requireAdmin, async (req, res) => {
  const { bookId } = req.body;
  if (!bookId) {
    return res.status(400).json({ error: "Missing bookId" });
  }

  try {
    await databases.updateDocument(
      process.env.APPWRITE_DATABASE_ID,
      process.env.APPWRITE_BOOKS_ID,
      bookId,
      { status: "approved" }
    );
    return res.json({ status: "approved" });
  } catch (error) {
    return res.status(500).json({ error: "Unable to approve" });
  }
});

router.post("/admin/review/reject", requireAdmin, async (req, res) => {
  const { bookId, reason } = req.body;
  if (!bookId) {
    return res.status(400).json({ error: "Missing bookId" });
  }

  try {
    await databases.updateDocument(
      process.env.APPWRITE_DATABASE_ID,
      process.env.APPWRITE_BOOKS_ID,
      bookId,
      { status: "rejected", reviewNote: reason || "Needs changes" }
    );
    return res.json({ status: "rejected" });
  } catch (error) {
    return res.status(500).json({ error: "Unable to reject" });
  }
});

export default router;
