import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext";

export function LoginPage() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const from = location.state?.from?.pathname ?? "/control";

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const success = login({ username, password });
    if (!success) {
      setError("Неправильне ім'я користувача або пароль.");
      return;
    }

    navigate(from, { replace: true });
  }

  return (
    <div className="mx-auto max-w-md space-y-4">
      <form onSubmit={handleSubmit} className="card bg-base-100 shadow-sm">
        <div className="card-body gap-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Вхід</legend>

            <label className="label" htmlFor="username">
              Ім&apos;я користувача
            </label>
            <input
              id="username"
              name="username"
              type="text"
              className="input w-full"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />

            <label className="label" htmlFor="password">
              Пароль
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="input w-full"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </fieldset>

          {error && (
            <div role="alert" className="alert alert-error">
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="btn btn-primary">
            Увійти
          </button>

          <p className="text-xs text-base-content/70">
            Навчальний тестовий користувач: логін{" "}
            <code className="font-mono">student</code>, пароль{" "}
            <code className="font-mono">traffic</code>.
          </p>
        </div>
      </form>
    </div>
  );
}