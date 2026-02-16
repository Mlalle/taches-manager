import React, { useEffect, useState } from "react";
import api from "../api/axios";
import TaskList from "../components/TaskList";
import TaskDetails from "../components/TaskDetails";

export default function Laboratoire() {
  const [tasks, setTasks] = useState([]);
  const [selected, setSelected] = useState(null);

  const [recette, setRecette] = useState("");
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
    setRecette(selected?.laboratoire?.recette || "");
  }, [selected]);

  const submit = async () => {
    if (!selected) return;
    setMsg("");
    setErr("");
    try {
      const { data } = await api.patch(`/tasks/${selected._id}/laboratoire`, { recette });
      setSelected(data);
      setMsg("✅ Recette envoyée.");
      await load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Erreur lors de l’envoi.");
    }
  };

  return (
    <div className="grid2">
      <div className="card">
        <div className="cardHeader">
          <div className="cardTitle">
            <b>Tâches publiées</b>
            <small>Cliquer sur une tâche pour la modifier</small>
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
            <h3>Ajouter / modifier la recette</h3>

            <textarea
              value={recette}
              onChange={(e) => setRecette(e.target.value)}
              placeholder="Recette du laboratoire…"
              rows={8}
              style={{ width: "100%" }}
            />

            {err && <div className="alert alertError mt10">{err}</div>}
            {msg && <div className="alert alertOk mt10">{msg}</div>}

            <button className="btnPrimary mt10" onClick={submit}>
              Envoyer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
