import React, { useEffect, useState } from "react";
import api from "../api/axios";
import TaskList from "../components/TaskList";
import TaskDetails from "../components/TaskDetails";

export default function MatierePremiere() {
  const [tasks, setTasks] = useState([]);
  const [selected, setSelected] = useState(null);

  const [noteStock, setNoteStock] = useState("");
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
    setNoteStock(selected?.matierePremiere?.noteStock || "");
  }, [selected]);

  const submit = async () => {
    if (!selected) return;
    setMsg("");
    setErr("");
    try {
      const { data } = await api.patch(`/tasks/${selected._id}/matiere-premiere`, { noteStock });
      setSelected(data);
      setMsg("✅ Stock mis à jour.");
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
            <h3>Matière première — note stock</h3>

            <textarea
              value={noteStock}
              onChange={(e) => setNoteStock(e.target.value)}
              placeholder="Qte matière utilisée + qte restante…"
              rows={8}
              style={{ width: "100%" }}
            />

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
