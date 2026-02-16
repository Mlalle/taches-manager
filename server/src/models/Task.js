import mongoose from "mongoose";

const chemItem = new mongoose.Schema(
  { nom: { type: String, required: true }, poids: { type: Number, required: true, min: 0 } },
  { _id: false }
);

const taskSchema = new mongoose.Schema(
  {
    publishStatus: { type: String, enum: ["draft", "published"], default: "draft" },

    planning: {
      status: { type: String, enum: ["a_faire"], default: "a_faire" },
      ordreFabrication: { type: String, required: true },
      designation: { type: String, required: true },
      machineTeinture: { type: String, required: true },
      metrageATeindre: { type: Number, required: true, min: 0 },
      equipe: { type: String, required: true },
    },

    laboratoire: {
      recette: { type: String, default: "" },
      updatedAt: { type: Date },
    },

    chimie: {
      pretraitement: { type: [chemItem], default: [] },
      teinture: { type: [chemItem], default: [] },
      finissage: { type: [chemItem], default: [] },
      updatedAt: { type: Date },
    },

    matierePremiere: {
      noteStock: { type: String, default: "" },
      updatedAt: { type: Date },
    },

    qualite: {
      status: {
        type: String,
        enum: ["a_modifier", "en_cours", "terminer", "en_attente"],
        default: "en_attente",
      },
      commentaire: { type: String, default: "" },
      updatedAt: { type: Date },
    },

    createdByDepartment: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
