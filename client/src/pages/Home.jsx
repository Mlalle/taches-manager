import React from "react";
import { useNavigate } from "react-router-dom";

const DEPTS = [
  { key: "planning", label: "Planning", desc: "Créer et publier les tâches" },
  { key: "chimie", label: "Chimie", desc: "Prétraitement, teinture, finissage" },
  { key: "laboratoire", label: "Laboratoire", desc: "Ajouter la recette" },
  { key: "matiere_premiere", label: "Matière première", desc: "Suivi stock utilisé / restant" },
  { key: "controle_qualite", label: "Contrôle qualité", desc: "Statuts + commentaires" },
];

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="appShell">
      <div className="topbar">
        <div className="topbarInner">
          <div className="brand">
            <div className="brandBadge" />
            <div className="brandTitle">
              <strong>Gestion des tâches</strong>
              <span>Choix du département</span>
            </div>
          </div>

          <span className="badge badgeBlue">MERN • MongoDB local</span>
        </div>
      </div>

      <div className="container">
        <div className="card">
          <div className="cardHeader">
            <div className="cardTitle">
              <b>Connexion</b>
              <small>Sélectionne ton département</small>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 12,
            }}
          >
            {DEPTS.map((d) => (
              <button
                key={d.key}
                className="taskItem"
                onClick={() => nav(`/login?dept=${d.key}`)}
                style={{ textAlign: "left" }}
              >
                <div className="taskTitle">
                  <b>{d.label}</b>
                </div>
                <div className="mt8 muted">{d.desc}</div>
                <div className="mt10">
                  <span className="badge badgeAmber">Se connecter</span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt16 muted">
            ⚠️ Comptes fixes : pas d’inscription depuis l’interface.
          </div>
        </div>
      </div>
    </div>
  );
}
