import { useEffect, useId, useState } from "react";
import { useTranslation } from "react-i18next";
import Apis, { endpoints } from "../../configs/Apis";
import { useAuth } from "../../contexts/AuthContext";
import useAllCourses from "../../hooks/useAllCourses";

const EMPTY = { full_name: "", phone: "", email: "", course_id: "", message: "", website: "" };

const fillFromUser = (values, user) =>
  user
    ? {
        ...values,
        full_name: values.full_name || user.full_name || "",
        phone: values.phone || user.phone || "",
        email: values.email || user.email || "",
      }
    : values;

export default function LeadForm({ defaultCourseId = "", source = "form", onDone, compact = false }) {
  const { t, i18n } = useTranslation();
  const id = useId();
  const { courses } = useAllCourses(i18n.language);
  const { user } = useAuth();
  const [values, setValues] = useState(() => fillFromUser({ ...EMPTY, course_id: defaultCourseId ? String(defaultCourseId) : "" }, user));

  useEffect(() => {
    if (user) setValues((current) => fillFromUser(current, user));
  }, [user]);
  const [status, setStatus] = useState({ state: "idle", message: "", fields: {} });

  const change = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!values.full_name.trim() || !values.phone.trim() || !values.course_id) {
      setStatus({ state: "error", message: t("lead.required"), fields: {} });
      return;
    }

    setStatus({ state: "sending", message: "", fields: {} });
    try {
      const payload = { ...values, source, full_name: values.full_name.trim(), phone: values.phone.trim(), email: values.email.trim() };
      if (!payload.course_id) delete payload.course_id;
      const res = await Apis.post(endpoints.leads, payload, { params: { locale: i18n.language } });
      setStatus({ state: "done", message: res.data.message || t("lead.thanks"), fields: {} });
      setValues(fillFromUser({ ...EMPTY }, user));
      if (onDone) setTimeout(onDone, 2200);
    } catch (err) {
      const data = err.response?.data || {};
      setStatus({ state: "error", message: data.error || t("lead.failed"), fields: data.fields || {} });
    }
  };

  const fieldError = (name) =>
    status.fields[name] ? (
      <span className="text-[11.5px] font-normal text-[#c0392b] dark:text-rose" id={`${id}-${name}-error`}>
        {status.fields[name]}
      </span>
    ) : null;

  const described = (name) => (status.fields[name] ? `${id}-${name}-error` : undefined);

  return (
    <form onSubmit={submit} noValidate className="lead-form">
      <div className={`grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="lead-field">
          <span className="sr-only">{t("lead.name")} *</span>
          <input name="full_name" value={values.full_name} onChange={change} placeholder={`${t("lead.name")} *`} autoComplete="name" maxLength={100} required aria-invalid={!!status.fields.full_name} aria-describedby={described("full_name")} />
          {fieldError("full_name")}
        </label>
        <label className="lead-field">
          <span className="sr-only">{t("lead.phone")} *</span>
          <input name="phone" type="tel" value={values.phone} onChange={change} placeholder={`${t("lead.phone")} *`} autoComplete="tel" maxLength={20} required aria-invalid={!!status.fields.phone} aria-describedby={described("phone")} />
          {fieldError("phone")}
        </label>
      </div>
      <label className="lead-field">
        <span className="sr-only">{t("lead.email")}</span>
        <input name="email" type="email" value={values.email} onChange={change} placeholder={t("lead.email")} autoComplete="email" maxLength={255} aria-invalid={!!status.fields.email} aria-describedby={described("email")} />
        {fieldError("email")}
      </label>
      <label className="lead-field">
        <span className="sr-only">{t("lead.course")} *</span>
        <select name="course_id" value={values.course_id} onChange={change} required className={values.course_id ? "" : "is-empty"} aria-invalid={!!status.fields.course} aria-describedby={described("course")}>
          <option value="" disabled>
            {t("lead.course")} *
          </option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
        {fieldError("course")}
      </label>
      <label className="lead-field">
        <span className="sr-only">{t("lead.message")}</span>
        <textarea name="message" rows={compact ? 4 : 3} value={values.message} onChange={change} placeholder={t("lead.message")} maxLength={1000} aria-invalid={!!status.fields.message} aria-describedby={described("message")} />
        {fieldError("message")}
      </label>
      <input type="text" name="website" value={values.website} onChange={change} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex justify-end">
        <button type="submit" className="lead-submit" disabled={status.state === "sending"}>
          {status.state === "sending" ? t("lead.sending") : t("lead.submit")}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 3 3 10.5l7 2.5m11-10-4 18-7-8m11-10L10 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <p
        className={`m-0 min-h-[1.4em] text-[12.5px] font-medium ${status.state === "error" ? "text-[#c0392b] dark:text-rose" : "text-[#0b7a4b] dark:text-mint"}`}
        role={status.state === "error" ? "alert" : "status"}
      >
        {status.message}
      </p>
    </form>
  );
}
