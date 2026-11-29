"use client";
import { useActionState, useEffect, useId, useRef } from "react";
import type { FormState } from "@/app/actions";
import { ThemedSelect } from "./themed-select";
export function ActionForm({
  action,
  children,
  label,
  className = "form-stack",
  quiet = false,
}: {
  action: (state: FormState, data: FormData) => Promise<FormState>;
  children?: React.ReactNode;
  label: string;
  className?: string;
  quiet?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const status = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (state.error) status.current?.focus();
  }, [state]);
  return (
    <form action={formAction} className={className} aria-busy={pending}>
      {children}
      <button
        type="submit"
        className={`button ${quiet ? "quiet" : ""}`}
        disabled={pending}
        aria-busy={pending}
      >
        {pending ? "Saving…" : label}
      </button>
      <p
        ref={status}
        tabIndex={-1}
        role="status"
        className={`form-status ${state.error ? "error" : state.success ? "success" : ""}`}
      >
        {state.error || state.success || ""}
      </p>
    </form>
  );
}
export function Field({
  label,
  name,
  type = "text",
  defaultValue = "",
  required = true,
  maxLength,
  min,
  max,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string | number;
  required?: boolean;
  maxLength?: number;
  min?: number | string;
  max?: number;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="field">
      {label}
      <input
        aria-label={label}
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        maxLength={maxLength}
        min={min}
        max={max}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
    </label>
  );
}
export function TextField({
  label,
  name,
  defaultValue = "",
  required = true,
  maxLength = 4000,
  rows = 4,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  maxLength?: number;
  rows?: number;
}) {
  return (
    <label className="field">
      {label}
      <textarea
        aria-label={label}
        name={name}
        defaultValue={defaultValue}
        required={required}
        maxLength={maxLength}
        rows={rows}
      />
    </label>
  );
}
export function SelectField({
  label,
  name,
  options,
  defaultValue = "",
  required = true,
}: {
  label: string;
  name: string;
  options: readonly string[] | { value: string; label: string }[];
  defaultValue?: string;
  required?: boolean;
}) {
  const id = useId();
  return (
    <label className="field" htmlFor={id}>
      {label}
      <ThemedSelect
        key={defaultValue}
        id={id}
        label={label}
        name={name}
        defaultValue={defaultValue}
        required={required}
        options={options.map((o) =>
          typeof o === "string"
            ? {
                value: o,
                label: o
                  .replaceAll("_", " ")
                  .toLowerCase()
                  .replace(/^./, (c) => c.toUpperCase()),
              }
            : o,
        )}
      />
    </label>
  );
}
