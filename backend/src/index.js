import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import healthRoutes from "./routes/health.js";
import paymentRoutes from "./routes/payments.js";
import adminRoutes from "./routes/admin.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5050;

app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.use("/api", healthRoutes);
app.use("/api", paymentRoutes);
app.use("/api", adminRoutes);

app.get("/", (req, res) => {
  res.send("LexoGraphix API");
});

app.listen(port, () => {
  console.log(`API running on port ${port}`);
});
