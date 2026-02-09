export function requireAdmin(req, res, next) {
  const secret = process.env.ADMIN_SECRET;
  const incoming = req.headers["x-admin-secret"];

  if (!secret || incoming !== secret) {
    return res.status(403).json({ error: "Admin access required" });
  }

  return next();
}
