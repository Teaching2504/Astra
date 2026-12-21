import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import AuthShell, { AuthField, FormMessage, PasswordInput, safeNext } from "../components/auth/AuthShell";
import { useAuth } from "../contexts/AuthContext";
import useDocumentTitle from "../hooks/useDocumentTitle";

const EMPTY = { full_name: "", email: "", phone: "", password: "", password_confirmation: "" };

export default function Register() {
  const { t } = useTranslation();
  const { user, register } = useAuth();
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState({ state: "idle", message: "", fields: {} });
  useDocumentTitle(t("auth.registerTitle"));

  if (user) return <Navigate to={next} replace />;

  const change = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));

  const validate = () => {
    const fields = {};
    if (!values.full_name.trim()) fields.full_name = t("auth.nameRequired");
    if (!values.email.trim()) fields.email = t("auth.emailRequired");
    if (values.password.length < 8) fields.password = t("auth.passwordShort");
    if (values.password !== values.password_confirmation) fields.password_confirmation = t("auth.passwordMismatch");
    return fields;
  };

  const submit = async (event) => {
    event.preventDefault();
    const fields = validate();
    if (Object.keys(fields).length) {
      setStatus({ state: "error", message: "", fields });
      return;
    }

    setStatus({ state: "sending", message: "", fields: {} });
    try {
      await register({
        full_name: values.full_name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        password: values.password,
      });
    } catch (err) {
      const data = err.response?.data || {};
      setStatus({ state: "error", message: data.error || t("auth.failed"), fields: data.fields || {} });
    }
  };

  const error = (name) => status.fields[name];
  const inputProps = (name) => ({
    name,
    value: values[name],
    onChange: change,
    "aria-invalid": !!error(name),
    "aria-describedby": error(name) ? `${name}-error` : undefined,
  });
  const sending = status.state === "sending";

  return (
    <AuthShell title={t("auth.registerTitle")} text={t("auth.registerText")} quote={false}>
      <form onSubmit={submit} noValidate className="mt-7 grid gap-4">
        <AuthField label={t("auth.fullName")} name="full_name" error={error("full_name")}>
          <input {...inputProps("full_name")} autoComplete="name" maxLength={100} autoFocus />
        </AuthField>
        <AuthField label={t("auth.email")} name="email" error={error("email")}>
          <input {...inputProps("email")} type="email" autoComplete="email" maxLength={255} />
        </AuthField>
        <AuthField label={t("auth.phone")} hint={t("auth.optional")} name="phone" error={error("phone")}>
          <input {...inputProps("phone")} type="tel" autoComplete="tel" maxLength={20} />
        </AuthField>
        <AuthField label={t("auth.password")} hint={t("auth.passwordHint")} name="password" error={error("password")}>
          <PasswordInput name="password" value={values.password} onChange={change} autoComplete="new-password" error={error("password")} />
        </AuthField>
        <AuthField label={t("auth.passwordConfirm")} name="password_confirmation" error={error("password_confirmation")}>
          <PasswordInput
            name="password_confirmation"
            value={values.password_confirmation}
            onChange={change}
            autoComplete="new-password"
            error={error("password_confirmation")}
          />
        </AuthField>

        <FormMessage status={status} />

        <button type="submit" className="btn mt-2 w-full" disabled={sending}>
          {sending ? t("auth.sending") : t("auth.register")}
        </button>
      </form>

      <p className="mt-6 text-[12.5px]">
        {t("auth.hasAccount")}{" "}
        <Link to={`/dang-nhap${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-bold text-navy underline underline-offset-2 dark:text-yellow">
          {t("auth.loginNow")}
        </Link>
      </p>
    </AuthShell>
  );
}
