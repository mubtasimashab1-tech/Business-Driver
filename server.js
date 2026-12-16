import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Local development convenience. Vercel provides environment variables directly.
dotenv.config({ path: path.join(__dirname, ".env") });

const { default: api } = await import("./routes/api.js");
const { notFound, errorHandler } = await import("./middleware/errorHandler.js");

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: "8mb" }));
app.use(morgan("dev"));

app.get("/api/health", (req, res) => res.json({ status: "ok", message: "Business Driver API is running" }));
app.use("/api", api);

// In local single-port mode, serve the Vite build from Express as well.
const dist = path.join(__dirname, "../frontend/dist");
if (fs.existsSync(path.join(dist, "index.html"))) {
  app.use(express.static(dist));
  app.get(/^\/(?!api).*/, (req, res) => res.sendFile(path.join(dist, "index.html")));
}

app.use(notFound);
app.use(errorHandler);

export default app;

// Start a normal HTTP server only when this file is run directly (not imported by Vercel).
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { default: connectDB } = await import("../database/connect.js");
  const PORT = process.env.PORT || 5000;
  try {
    await connectDB();
    const server = app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
    const shutdown = async () => {
      server.close();
      const { closeDB } = await import("../database/connect.js");
      await closeDB();
      process.exit(0);
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (err) {
    console.error("Could not start:", err.message);
    process.exit(1);
  }
}
