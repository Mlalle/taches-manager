import React from "react";

function badgeForQualite(status) {
  if (status === "terminer") return "badge badgeGreen";
  if (status === "en_cours") return "badge badgeBlue";
  if (status === "a_modifier") return "badge badgeRed";
  return "badge badgeAmber";
}

export default function TaskList({ tasks, onSelect }) {
  return (
    <div className="formGrid">
      {tasks.map((t) => (
        <div key={t._id} className="taskItem" onClick={() => onSelect(t)}>
          <div className="taskTitle">
            <b>OF:</b> {t.planning?.ordreFabrication}
            <span className="muted">—</span>
            <b>{t.planning?.designation}</b>
          </div>

          <div className="mt8 flex wrap gap8">
            <span className={`badge ${t.publishStatus === "published" ? "badgeGreen" : "badgeAmber"}`}>
              {t.publishStatus}
            </span>
            <span className={badgeForQualite(t.qualite?.status)}>
              Qualité: {t.qualite?.status || "—"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
