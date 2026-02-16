import React, { useEffect, useState } from "react";
import api from "../api/axios";
import TaskList from "../components/TaskList";
import TaskDetails from "../components/TaskDetails";

export default function Planning() {
  const [tasks, setTasks] = useState([]);
  const [selected, setSelected] = useState(null);

  const [form, setForm] = useState({
    ordreFabrication: "",
    designation: "",
    machineTeinture: "",
    metrageATeindre: "",
    equipe: "",
  });

  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const load = async () => {
    const { data } = await api.get("/tasks"); // planning voit draft + published
    setTasks(data);
  };

  useEffect(() => {
    load();
  }, []);

  const resetAlerts = () => {
    setMsg("");
    setErr("");
  };

  const create = async (e) => {
    e.preventDefault();
    resetAlerts();

    const m = Number(form.metrageATeindre);
    if (Number.isNaN(m)) {
      setErr("Métrage invalide (nombre uniquement).");
      return;
    }

    try {
      const payload = {
        ordreFabrication: form.ordreFabrication.trim(),
        designation: form.designation.trim(),
        machineTeinture: form.machineTeinture.trim(),
        metrageATeindre: m,
        equipe: form.equipe.trim(),
      };

      const { data } = await api.post("/tasks", payload);

      setForm({ ordreFabrication: "", designation: "", machineTeinture: "", metrageATeindre: "", equipe: "" });
      setSelected(data);
      setMsg("✅ Tâche créée (Draft). Pense à publier pour la rendre visible.");
      await load();
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Erreur lors de la création.");
    }
  };

  const publish = async () => {
    if (!selected) return;
    resetAlerts();

    try {
      const { data } = await api.patch(`/tasks/${selected._id}/publish`);
      setSelected(data);
      setMsg("✅ Tâche publiée (visible pour tous).");
      await load();
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Erreur lors de la publication.");
    }
  };

  return (
    <div className="grid2">
      {/* Colonne gauche: création + liste */}
      <div className="card">
        <div className="cardHeader">
          <div className="cardTitle">
            <b>Planning</b>
            <small>Créer une tâche puis publier</small>
          </div>
          <button className="btnSmall" onClick={load}>
            Rafraîchir
          </button>
        </div>

        <h3>Créer une tâche (Draft)</h3>

        <form onSubmit={create} className="formGrid mt10">
          <input
            required
            placeholder="Ordre de fabrication"
            value={form.ordreFabrication}
            onChange={(e) => setForm((s) => ({ ...s, ordreFabrication: e.target.value }))}
          />

          <input
            required
            placeholder="Désignation"
            value={form.designation}
            onChange={(e) => setForm((s) => ({ ...s, designation: e.target.value }))}
          />

          <div className="formRow2">
            <input
              required
              placeholder="Machine teinture"
              value={form.machineTeinture}
              onChange={(e) => setForm((s) => ({ ...s, machineTeinture: e.target.value }))}
            />

            <input
              required
              type="number"
              min="0"
              placeholder="Métrage à teindre"
              value={form.metrageATeindre}
              onChange={(e) => setForm((s) => ({ ...s, metrageATeindre: e.target.value }))}
            />
          </div>

          <input
            required
            placeholder="N° équipe"
            value={form.equipe}
            onChange={(e) => setForm((s) => ({ ...s, equipe: e.target.value }))}
          />

          {err && <div className="alert alertError">{err}</div>}
          {msg && <div className="alert alertOk">{msg}</div>}

          <div className="row spaceBetween">
            <button type="submit" className="btnPrimary">
              Créer
            </button>
            <button
              type="button"
              className="btnGhost btnSmall"
              onClick={() => {
                setForm({ ordreFabrication: "", designation: "", machineTeinture: "", metrageATeindre: "", equipe: "" });
                resetAlerts();
              }}
            >
              Vider
            </button>
          </div>
        </form>

        <hr />

        <div className="cardHeader">
          <div className="cardTitle">
            <b>Toutes les tâches</b>
            <small>Draft + Publiées</small>
          </div>
        </div>

        <TaskList tasks={tasks} onSelect={(t) => { setSelected(t); resetAlerts(); }} />
      </div>

      {/* Colonne droite: détails + publier */}
      <div className="card">
        <TaskDetails task={selected} />

        {selected && (
          <div className="mt12">
            {selected.publishStatus === "draft" ? (
              <button className="btnPrimary" onClick={publish}>
                Publier (visible pour tous)
              </button>
            ) : (
              <div className="alert alertOk mt10">✅ Cette tâche est déjà publiée.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
