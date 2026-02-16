import React, { useEffect, useState } from "react";
import api from "../api/axios";
import TaskList from "../components/TaskList";
import TaskDetails from "../components/TaskDetails";

const STATUSES = [
  { value: "a_modifier", label: "À modifier (avec commentaire)" },
  { value: "en_cours", label: "En cours" },
  { value: "terminer", label: "Terminer" },
  { value: "en_attente", label: "En attente" },
];

export default function ControleQualite() {
  const [tasks, setTasks] = useState([]);
  const [selected, setSelected] = useState(null);

  const [status, setStatus] = useState("en_attente");
  const [commentaire, setCommentaire] = useState("");

  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const load = async () => {
    const { data } = await api.get("/tasks?published=true");
    setTasks(data);
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    setMsg("");
    setErr("");
    setStatus(selected?.qualite?.status || "en_attente");
    setCommentaire(selected?.qualite?.commentaire || "");
  }, [selected]);

  const submit = async () => {
    if (!selected) return;
    setMsg("");
    setErr("");

    if (status === "a_modifier" && !commentaire.trim()) {
      setErr("Commentaire obligatoire pour le statut « À modifier ».");
      return;
    }

    try {
      const { data } = await api.patch(`/tasks/${selected._id}/qualite`, { status, commentaire });
      setSelected(data);
      setMsg("✅ Statut qualité mis à jour.");
      await load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Erreur de mise à jour.");
    }
  };

  return (
    <div className="grid2">
      <div className="card">
        <div className="cardHeader">
          <div className="cardTitle">
            <b>Tâches publiées</b>
            <small>Choisir une tâche</small>
          </div>
          <button className="btnSmall" onClick={load}>Rafraîchir</button>
        </div>

        <TaskList tasks={tasks} onSelect={setSelected} />
      </div>

      <div className="card">
        <TaskDetails task={selected} />

        {selected && (
          <div className="mt12">
            <hr />
            <h3>Contrôle qualité</h3>

            <label className="mt10">
              Statut
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="mt8">
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt10">
              Commentaire
              <textarea
                value={commentaire}
                onChange={(e) => setCommentaire(e.target.value)}
                placeholder="Commentaire (obligatoire si À modifier)…"
                rows={6}
                className="mt8"
              />
            </label>

            {err && <div className="alert alertError mt10">{err}</div>}
            {msg && <div className="alert alertOk mt10">{msg}</div>}

            <button className="btnPrimary mt10" onClick={submit}>
              Enregistrer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
