import React, { FormEvent, useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Icon from "../Icon";

interface RedirectState {
  from?: { pathname?: string };
}

const getErrorMessage = (error: unknown, fallback: string): string => {
  if (axios.isAxiosError<{ message?: string; error?: string }>(error)) {
    return error.response?.data?.message || error.response?.data?.error || fallback;
  }
  return fallback;
};

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as RedirectState | null)?.from?.pathname || "/tickets";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setErrorMessage("");
    setSubmitting(true);
    try {
      await login(username, password);
      navigate(from, { replace: true });
    } catch (error) {
      setErrorMessage(getErrorMessage(error, "Identifiants invalides"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card page-surface">
      <div className="auth-brand"><span className="brand-mark">T</span><span>TicketFlow</span></div>
      <h1 className="auth-title">Connexion</h1>
      <p className="auth-intro">Connectez-vous pour consulter et gérer vos tickets.</p>
      {errorMessage && <p className="auth-alert" role="alert">{errorMessage}</p>}
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-field">
        <label className="form-label" htmlFor="login-username">Nom d’utilisateur</label>
        <input
          className="form-control"
          id="login-username"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />
        </div>
        <div className="form-field">
        <label className="form-label" htmlFor="login-password">Mot de passe</label>
        <div className="password-field">
          <input
            className="form-control"
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}>
            <Icon name={showPassword ? "eye-off" : "eye"} size={16} />
          </button>
        </div>
        </div>
        <button type="submit" className="action-button primary auth-submit" disabled={submitting}>
          {submitting ? "Connexion…" : "Se connecter"}
        </button>
      </form>
      <p className="auth-switch">Pas encore de compte ? <Link to="/register">Créer un compte</Link></p>
      </div>
    </section>
  );
};

export default LoginPage;
