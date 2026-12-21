import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import AuthShell, { AuthField, FormMessage, PasswordInput, safeNext } from "../components/auth/AuthShell";
import { useAuth } from "../contexts/AuthContext";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Login() {
  const { t } = useTranslation();
  const { user, login, continueAsGuest } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const [values, setValues] = useState({ login: "", password: "" });
  const [status, setStatus] = useState({ state: "idle", message: "" });
  useDocumentTitle(t("auth.loginTitle"));

  if (user) return <Navigate to={next} replace />;

  const change = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!values.login.trim() || !values.password) {
      setStatus({ state: "error", message: t("auth.loginRequired") });
      return;
    }

    setStatus({ state: "sending", message: "" });
    try {
      await login(values.login.trim(), values.password);
    } catch (err) {
      setStatus({ state: "error", message: err.response?.data?.error || t("auth.failed") });
    }
  };

  const asGuest = () => {
    continueAsGuest();
    navigate(next, { replace: true });
  };

  const sending = status.state === "sending";

  return (
    <AuthShell title={t("auth.loginTitle")} text={t("auth.loginText")}>
      <form onSubmit={submit} noValidate className="mt-7 grid gap-5">
        <AuthField label={t("auth.loginField")} name="login">
          <input name="login" value={values.login} onChange={change} autoComplete="username" maxLength={255} autoFocus />
        </AuthField>
        <AuthField label={t("auth.password")} name="password">
          <PasswordInput name="password" value={values.password} onChange={change} autoComplete="current-password" />
        </AuthField>

        <FormMessage status={status} />

        <div className="grid gap-3 pt-2">
          <button type="submit" className="btn w-full" disabled={sending}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M17 9V7A5 5 0 0 0 7 7v2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2ZM9 7a3 3 0 0 1 6 0v2H9Z" />
            </svg>
            {sending ? t("auth.sending") : t("auth.login")}
          </button>
          <button type="button" className="btn line w-full" onClick={asGuest} disabled={sending}>
            {t("auth.guest")}
          </button>
        </div>
      </form>

      <p className="mt-6 text-[12.5px]">
        {t("auth.noAccount")}{" "}
        <Link to={`/dang-ky${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-bold text-navy underline underline-offset-2 dark:text-yellow">
          {t("auth.registerNow")}
        </Link>
      </p>
    </AuthShell>
  );
}
