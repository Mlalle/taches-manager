import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    department: {
      type: String,
      enum: ["planning", "chimie", "laboratoire", "matiere_premiere", "controle_qualite"],
      required: true,
      unique: true,
    },
    username: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
