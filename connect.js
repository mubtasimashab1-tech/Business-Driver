import mongoose from "mongoose";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_URI = "mongodb://127.0.0.1:27017/business_driver";
let embedded = null;
let connectionPromise = null;

const isLocal = (uri) => {
  try {
    return ["localhost", "127.0.0.1", "::1"].includes(new URL(uri).hostname);
  } catch {
    return false;
  }
};

async function startEmbedded() {
  const { MongoMemoryServer } = await import("mongodb-memory-server");
  const dbPath = path.join(__dirname, "data");
  fs.mkdirSync(dbPath, { recursive: true });
  console.log("Starting built-in MongoDB (first run downloads it once, please wait)...");
  embedded = await MongoMemoryServer.create({
    instance: { dbPath, port: 27018, storageEngine: "wiredTiger" }
  });
  const uri = embedded.getUri("business_driver");
  await mongoose.connect(uri);
  console.log(`Built-in MongoDB running. Data is saved in: ${dbPath}`);
}

export default async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (connectionPromise) return connectionPromise;

  connectionPromise = (async () => {
    const isProduction = process.env.NODE_ENV === "production" || process.env.VERCEL === "1";
    if (isProduction && !process.env.MONGO_URI) {
      throw new Error("MONGO_URI is required in production. Configure a MongoDB Atlas connection string in Vercel.");
    }

    const uri = process.env.MONGO_URI || DEFAULT_URI;
    try {
      const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
      console.log(`MongoDB connected: ${conn.connection.host}`);
    } catch (err) {
      // Embedded MongoDB is for local development only; it is not persistent serverless storage.
      if (isProduction || !isLocal(uri)) throw err;
      console.log("No local MongoDB detected.");
      await startEmbedded();
    }

    await Promise.all(Object.values(mongoose.models).map((model) => model.init().catch(() => {})));
    return mongoose.connection;
  })();

  try {
    return await connectionPromise;
  } catch (error) {
    connectionPromise = null;
    throw error;
  }
}

export async function closeDB() {
  await mongoose.disconnect().catch(() => {});
  connectionPromise = null;
  if (embedded) await embedded.stop({ doCleanup: false }).catch(() => {});
  embedded = null;
}
