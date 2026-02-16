import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../auth/AuthContext";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

const DEPT_LABELS = {
  planning: "Planning",
  chimie: "Chimie",
  laboratoire: "Laboratoire",
  matiere_premiere: "Matière première",
  controle_qualite: "Contrôle qualité",
};

export default function Login() {
  const q = useQuery();
  const dept = q.get("dept") || "";

  const nav = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState(dept); // prérempli
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const label = DEPT_LABELS[dept] || "Département";

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      const { data } = await api.post("/auth/login", { username, password });
      login(data);
      nav("/app", { replace: true });
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Erreur de connexion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="appShell">
      <div className="topbar">
        <div className="topbarInner">
          <div className="brand">
            <div className="brandBadge" />
            <div className="brandTitle">
              <strong>Connexion</strong>
              <span>{label}</span>
            </div>
          </div>

          <button className="btnSmall" onClick={() => nav("/")}>
            ⟵ Retour
          </button>
        </div>
      </div>

      <div className="container" style={{ display: "grid", placeItems: "center" }}>
        <div className="card" style={{ width: "min(520px, 100%)" }}>
          <div className="cardHeader">
            <div className="cardTitle">
              <b>Se connecter</b>
              <small>Entre tes identifiants</small>
            </div>
            {dept ? <span className="badge badgeBlue">{dept}</span> : null}
          </div>

          <form onSubmit={submit} className="formGrid">
            <div>
              <label>Nom d’utilisateur</label>
              <input
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username"
                autoComplete="username"
              />
            </div>

            <div>
              <label>Mot de passe</label>
              <input
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
                type="password"
                autoComplete="current-password"
              />
            </div>

            {err && <div className="alert alertError">{err}</div>}

            <button className="btnPrimary" type="submit" disabled={loading}>
              {loading ? "Connexion..." : "Se connecter"}
            </button>

            <div className="muted">
              Astuce : le username est souvent le même que le département (ex: <b>planning</b>).
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
