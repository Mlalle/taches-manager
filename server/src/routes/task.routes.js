import express from "express";
import Task from "../models/Task.js";
import { auth, requireDepartment } from "../middleware/auth.js";

const router = express.Router();

// GET published tasks for everyone (logged-in)
router.get("/", auth, async (req, res) => {
  const onlyPublished = req.query.published === "true";
  const filter = onlyPublished ? { publishStatus: "published" } : {};
  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json(tasks);
});

// GET task by id
router.get("/:id", auth, async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Not found" });

  // rule: if not published, only planning can view
  if (task.publishStatus !== "published" && req.user.department !== "planning") {
    return res.status(403).json({ message: "Forbidden" });
  }
  res.json(task);
});

// CREATE task (planning only)
router.post("/", auth, requireDepartment("planning"), async (req, res) => {
  const { ordreFabrication, designation, machineTeinture, metrageATeindre, equipe } = req.body || {};
  if (!ordreFabrication || !designation || !machineTeinture || metrageATeindre == null || !equipe) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const task = await Task.create({
    publishStatus: "draft",
    planning: { status: "a_faire", ordreFabrication, designation, machineTeinture, metrageATeindre, equipe },
    createdByDepartment: "planning",
  });

  res.status(201).json(task);
});

// PUBLISH task (planning only)
router.patch("/:id/publish", auth, requireDepartment("planning"), async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Not found" });

  task.publishStatus = "published";
  await task.save();
  res.json(task);
});

// LABORATOIRE
router.patch("/:id/laboratoire", auth, requireDepartment("laboratoire"), async (req, res) => {
  const { recette } = req.body || {};
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Not found" });
  if (task.publishStatus !== "published") return res.status(403).json({ message: "Not published" });

  task.laboratoire.recette = recette ?? "";
  task.laboratoire.updatedAt = new Date();
  await task.save();
  res.json(task);
});

// CHIMIE
router.patch("/:id/chimie", auth, requireDepartment("chimie"), async (req, res) => {
  const { pretraitement = [], teinture = [], finissage = [] } = req.body || {};
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Not found" });
  if (task.publishStatus !== "published") return res.status(403).json({ message: "Not published" });

  task.chimie.pretraitement = pretraitement;
  task.chimie.teinture = teinture;
  task.chimie.finissage = finissage;
  task.chimie.updatedAt = new Date();
  await task.save();
  res.json(task);
});

// MATIERE PREMIERE
router.patch("/:id/matiere-premiere", auth, requireDepartment("matiere_premiere"), async (req, res) => {
  const { noteStock } = req.body || {};
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Not found" });
  if (task.publishStatus !== "published") return res.status(403).json({ message: "Not published" });

  task.matierePremiere.noteStock = noteStock ?? "";
  task.matierePremiere.updatedAt = new Date();
  await task.save();
  res.json(task);
});

// CONTROLE QUALITE
router.patch("/:id/qualite", auth, requireDepartment("controle_qualite"), async (req, res) => {
  const { status, commentaire } = req.body || {};
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Not found" });
  if (task.publishStatus !== "published") return res.status(403).json({ message: "Not published" });

  if (status === "a_modifier" && (!commentaire || !commentaire.trim())) {
    return res.status(400).json({ message: "Commentaire obligatoire pour a_modifier" });
  }

  task.qualite.status = status ?? task.qualite.status;
  task.qualite.commentaire = commentaire ?? task.qualite.commentaire;
  task.qualite.updatedAt = new Date();
  await task.save();
  res.json(task);
});

export default router;
