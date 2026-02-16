import React from "react";
import { useAuth } from "../auth/AuthContext";
import Planning from "../dashboards/Planning";
import Chimie from "../dashboards/Chimie";
import Laboratoire from "../dashboards/Laboratoire";
import MatierePremiere from "../dashboards/MatierePremiere";
import ControleQualite from "../dashboards/ControleQualite";

export default function Dashboard() {
  const { user, logout } = useAuth();

  const render = () => {
    switch (user.department) {
      case "planning":
        return <Planning />;
      case "chimie":
        return <Chimie />;
      case "laboratoire":
        return <Laboratoire />;
      case "matiere_premiere":
        return <MatierePremiere />;
      case "controle_qualite":
        return <ControleQualite />;
      default:
        return <div>Département inconnu</div>;
    }
  };

  return (
  <div className="appShell">
    <div className="topbar">
      <div className="topbarInner">
        <div className="brand">
          <div className="brandBadge" />
          <div className="brandTitle">
            <strong>Gestion des tâches</strong>
            <span>Département: {user.department}</span>
          </div>
        </div>

        <button className="btnDanger btnSmall" onClick={logout}>Déconnexion</button>
      </div>
    </div>

    <div className="container">
      {render()}
    </div>
  </div>
);

}
