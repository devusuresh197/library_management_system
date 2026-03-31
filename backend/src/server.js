import dotenv from "dotenv";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";
import { bootstrapData } from "./seed/bootstrap.js";

dotenv.config();

const port = process.env.PORT || 5000;

async function start() {
  await connectDatabase();
  await bootstrapData();
  app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
