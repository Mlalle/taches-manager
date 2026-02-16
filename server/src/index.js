import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/task.routes.js";
import { seedUsers } from "./seed.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("API OK"));
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

const port = process.env.PORT || 5000;

(async () => {
  await connectDB(process.env.MONGO_URI);
  await seedUsers();
  app.listen(port, () => console.log(`✅ Server running on http://localhost:${port}`));
})();
