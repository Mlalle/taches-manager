import React from "react";

export default function TaskDetails({ task }) {
  if (!task) return <div className="card"><p>Sélectionne une tâche.</p></div>;

  return (
    <div className="card">
      <div className="cardHeader">
        <div className="cardTitle">
          <b>Détails</b>
          <small>ID: {task._id}</small>
        </div>
        <span className={`badge ${task.publishStatus === "published" ? "badgeGreen" : "badgeAmber"}`}>
          {task.publishStatus}
        </span>
      </div>

      <div className="formGrid">
        <div><b>OF:</b> <span className="muted">{task.planning.ordreFabrication}</span></div>
        <div><b>Désignation:</b> <span className="muted">{task.planning.designation}</span></div>
        <div className="formRow2">
          <div><b>Machine:</b> <span className="muted">{task.planning.machineTeinture}</span></div>
          <div><b>Équipe:</b> <span className="muted">{task.planning.equipe}</span></div>
        </div>
        <div><b>Métrage:</b> <span className="muted">{task.planning.metrageATeindre}</span></div>

        <hr />

        <div><b>Recette labo:</b> <span className="muted">{task.laboratoire?.recette || "—"}</span></div>

        <div><b>Matière première:</b> <span className="muted">{task.matierePremiere?.noteStock || "—"}</span></div>

        <div>
          <b>Qualité:</b>{" "}
          <span className="muted">
            {task.qualite?.status || "—"}{task.qualite?.commentaire ? ` — ${task.qualite.commentaire}` : ""}
          </span>
        </div>

        <details>
          <summary className="muted" style={{ cursor: "pointer" }}>Voir Chimie (JSON)</summary>
          <pre style={{ whiteSpace: "pre-wrap", margin: "10px 0 0 0" }}>
{JSON.stringify(task.chimie, null, 2)}
          </pre>
        </details>
      </div>
    </div>
  );
}
