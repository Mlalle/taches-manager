import bcrypt from "bcryptjs";
import User from "./models/User.js";

export async function seedUsers() {
  const existing = await User.countDocuments();
  if (existing > 0) {
    console.log("ℹ️ Users already exist, skipping seed.");
    return;
  }

  const defaults = [
    { department: "planning", username: "planning", password: "planning123" },
    { department: "laboratoire", username: "laboratoire", password: "labo123" },
    { department: "chimie", username: "chimie", password: "chimie123" },
    { department: "matiere_premiere", username: "matiere_premiere", password: "mp123" },
    { department: "controle_qualite", username: "controle_qualite", password: "cq123" },
  ];

  const docs = await Promise.all(
    defaults.map(async (u) => ({
      department: u.department,
      username: u.username,
      passwordHash: await bcrypt.hash(u.password, 10),
    }))
  );

  await User.insertMany(docs);
  console.log("✅ Seed users inserted");
}
