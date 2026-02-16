import React, { useEffect, useState } from "react";
import api from "../api/axios";
import TaskList from "../components/TaskList";
import TaskDetails from "../components/TaskDetails";

function ItemRow({ item, onChange, onRemove }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 140px 90px", gap: 8, marginBottom: 8 }}>
      <input
        placeholder="Nom"
        value={item.nom}
        onChange={(e) => onChange({ ...item, nom: e.target.value })}
      />
      <input
        placeholder="Poids"
        value={item.poids}
        onChange={(e) => onChange({ ...item, poids: e.target.value })}
      />
      <button type="button" className="btnSmall" onClick={onRemove}>
        Suppr
      </button>
    </div>
  );
}

function normalizeItems(items) {
  return (items || [])
    .filter((x) => (x?.nom || "").trim() !== "")
    .map((x) => ({ nom: x.nom.trim(), poids: Number(x.poids) || 0 }));
}

export default function Chimie() {
  const [tasks, setTasks] = useState([]);
  const [selected, setSelected] = useState(null);

  const [pretraitement, setPretraitement] = useState([]);
  const [teinture, setTeinture] = useState([]);
  const [finissage, setFinissage] = useState([]);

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
    const c = selected?.chimie || {};
    setPretraitement((c.pretraitement || []).map((i) => ({ nom: i.nom || "", poids: i.poids ?? "" })));
    setTeinture((c.teinture || []).map((i) => ({ nom: i.nom || "", poids: i.poids ?? "" })));
    setFinissage((c.finissage || []).map((i) => ({ nom: i.nom || "", poids: i.poids ?? "" })));
  }, [selected]);

  const addRow = (setter) => setter((s) => [...s, { nom: "", poids: "" }]);

  const submit = async () => {
    if (!selected) return;
    setMsg("");
    setErr("");
    try {
      const payload = {
        pretraitement: normalizeItems(pretraitement),
        teinture: normalizeItems(teinture),
        finissage: normalizeItems(finissage),
      };
      const { data } = await api.patch(`/tasks/${selected._id}/chimie`, payload);
      setSelected(data);
      setMsg("✅ Chimie mise à jour.");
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
            <small>Choisir une tâche à compléter</small>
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
            <h3>Chimie</h3>

            <div className="card mt10" style={{ boxShadow: "none" }}>
              <div className="cardHeader">
                <div className="cardTitle">
                  <b>Prétraitement</b>
                  <small>Nom + poids</small>
                </div>
                <button className="btnSmall" type="button" onClick={() => addRow(setPretraitement)}>
                  + Ajouter
                </button>
              </div>

              {pretraitement.length === 0 && <p className="muted">Aucun élément</p>}
              {pretraitement.map((it, idx) => (
                <ItemRow
                  key={idx}
                  item={it}
                  onChange={(next) => setPretraitement((s) => s.map((x, i) => (i === idx ? next : x)))}
                  onRemove={() => setPretraitement((s) => s.filter((_, i) => i !== idx))}
                />
              ))}
            </div>

            <div className="card mt12" style={{ boxShadow: "none" }}>
              <div className="cardHeader">
                <div className="cardTitle">
                  <b>Produits de teinture</b>
                  <small>Nom + poids</small>
                </div>
                <button className="btnSmall" type="button" onClick={() => addRow(setTeinture)}>
                  + Ajouter
                </button>
              </div>

              {teinture.length === 0 && <p className="muted">Aucun élément</p>}
              {teinture.map((it, idx) => (
                <ItemRow
                  key={idx}
                  item={it}
                  onChange={(next) => setTeinture((s) => s.map((x, i) => (i === idx ? next : x)))}
                  onRemove={() => setTeinture((s) => s.filter((_, i) => i !== idx))}
                />
              ))}
            </div>

            <div className="card mt12" style={{ boxShadow: "none" }}>
              <div className="cardHeader">
                <div className="cardTitle">
                  <b>Produits de finissage</b>
                  <small>Nom + poids</small>
                </div>
                <button className="btnSmall" type="button" onClick={() => addRow(setFinissage)}>
                  + Ajouter
                </button>
              </div>

              {finissage.length === 0 && <p className="muted">Aucun élément</p>}
              {finissage.map((it, idx) => (
                <ItemRow
                  key={idx}
                  item={it}
                  onChange={(next) => setFinissage((s) => s.map((x, i) => (i === idx ? next : x)))}
                  onRemove={() => setFinissage((s) => s.filter((_, i) => i !== idx))}
                />
              ))}
            </div>

            {err && <div className="alert alertError mt12">{err}</div>}
            {msg && <div className="alert alertOk mt12">{msg}</div>}

            <button className="btnPrimary mt12" onClick={submit}>
              Enregistrer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
