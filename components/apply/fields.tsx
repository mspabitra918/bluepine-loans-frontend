"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Option } from "./options";

const control =
  "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-600/30 disabled:bg-wash";
const controlState = (error?: string) =>
  error ? "border-red-400" : "border-line focus:border-brand-600";

// Inputs deliberately have no `name`: the form is fully controlled, and a
// click before hydration would otherwise natively submit the values.

const describedBy = (id: string, error?: string, hint?: string) =>
  [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") ||
  undefined;

type WrapperProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function Field({
  id,
  label,
  hint,
  error,
  optional,
  className,
  children,
}: WrapperProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {optional && (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      <ErrorText id={id} error={error} />
    </div>
  );
}

export function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
      {error}
    </p>
  );
}

type BaseProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  className?: string;
};

type TextProps = BaseProps &
  Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "id" | "value" | "onChange" | "className"
  > & {
    value: string;
    onChange: (value: string) => void;
  };

export function TextInput({
  id,
  label,
  hint,
  error,
  optional,
  className,
  value,
  onChange,
  ...rest
}: TextProps) {
  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      className={className}
    >
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, controlState(error))}
        {...rest}
      />
    </Field>
  );
}

export function PasswordInput(props: Omit<TextProps, "type">) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <TextInput
        {...props}
        type={visible ? "text" : "password"}
        className="pr-12"
      />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={visible ? "Hide" : "Show"}
        className="absolute right-0 top-0 h-full px-4 text-gray-500 hover:text-ink"
      >
        {visible ? (
          <EyeOff className="w-4 h-4" strokeWidth={1.5} />
        ) : (
          <Eye className="w-4 h-4" strokeWidth={1.5} />
        )}
      </button>
    </div>
  );
}

/** Formats a digit string for display, e.g. phone "(555) 555-0199". */
const formatters = {
  phone: (d: string) =>
    d.length < 4
      ? d
      : d.length < 7
        ? `(${d.slice(0, 3)}) ${d.slice(3)}`
        : `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`,
  ssn: (d: string) =>
    d.length < 4
      ? d
      : d.length < 6
        ? `${d.slice(0, 3)}-${d.slice(3)}`
        : `${d.slice(0, 3)}-${d.slice(3, 5)}-${d.slice(5)}`,
  plain: (d: string) => d,
};

type DigitsProps = Omit<TextProps, "onChange" | "type"> & {
  maxDigits: number;
  format?: keyof typeof formatters;
  /** Hide the value behind a show/hide toggle (SSN, account numbers). */
  sensitive?: boolean;
  type?: "text" | "tel";
  onChange: (digits: string) => void;
};

/** Stores digits only, displays them formatted. */
export function DigitsInput({
  id,
  label,
  hint,
  error,
  optional,
  className,
  value,
  onChange,
  maxDigits,
  format = "plain",
  sensitive,
  type = "text",
  ...rest
}: DigitsProps) {
  const [shown, setShown] = useState(false);
  const masked = sensitive && !shown;

  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      className={className}
    >
      <div className="relative">
        <input
          id={id}
          type={masked ? "password" : type}
          inputMode="numeric"
          value={formatters[format](value)}
          onChange={(e) =>
            onChange(e.target.value.replace(/\D/g, "").slice(0, maxDigits))
          }
          aria-invalid={!!error}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(control, controlState(error), sensitive && "pr-12")}
          {...rest}
        />
        {sensitive && (
          <button
            type="button"
            onClick={() => setShown((s) => !s)}
            className="absolute inset-y-0 right-0 mt-1.5 flex w-12 items-center justify-center text-muted hover:text-ink"
            aria-label={shown ? `Hide ${label}` : `Show ${label}`}
            aria-pressed={shown}
          >
            {shown ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        )}
      </div>
    </Field>
  );
}

type NumberProps = Omit<TextProps, "value" | "onChange" | "type"> & {
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
};

/** Number input where NaN means "empty". */
export function NumberInput({
  id,
  label,
  hint,
  error,
  optional,
  className,
  value,
  onChange,
  prefix,
  ...rest
}: NumberProps) {
  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      className={className}
    >
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute inset-y-0 left-0 mt-1.5 flex items-center pl-4 text-muted">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="numeric"
          value={Number.isNaN(value) ? "" : value}
          onChange={(e) =>
            onChange(e.target.value === "" ? NaN : Number(e.target.value))
          }
          onWheel={(e) => e.currentTarget.blur()}
          aria-invalid={!!error}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(control, controlState(error), prefix && "pl-8")}
          {...rest}
        />
      </div>
    </Field>
  );
}

type SelectProps<V extends string | number> = BaseProps & {
  value: V | "";
  options: Option<V>[];
  placeholder?: string;
  onChange: (value: V) => void;
  autoComplete?: string;
};

export function SelectInput<V extends string | number>({
  id,
  label,
  hint,
  error,
  optional,
  className,
  value,
  options,
  placeholder = "Select…",
  onChange,
  autoComplete,
}: SelectProps<V>) {
  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      className={className}
    >
      <select
        id={id}
        value={String(value)}
        autoComplete={autoComplete}
        onChange={(e) => {
          const opt = options.find((o) => String(o.value) === e.target.value);
          if (opt) onChange(opt.value);
        }}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(
          control,
          controlState(error),
          value === "" && "text-muted",
        )}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={String(o.value)}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

type ChoiceProps<V> = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  value: V | null | "";
  options: { value: V; label: string; hint?: string }[];
  onChange: (value: V) => void;
  columns?: 2 | 3 | 4;
  className?: string;
};

/** Radio group rendered as selectable cards. */
export function ChoiceGroup<V extends string | number | boolean>({
  id,
  label,
  hint,
  error,
  value,
  options,
  onChange,
  columns = 2,
  className,
}: ChoiceProps<V>) {
  const cols = {
    2: "grid-cols-2",
    3: "grid-cols-2 sm:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-4",
  }[columns];
  return (
    <fieldset
      className={className}
      aria-describedby={describedBy(id, error, hint)}
      data-invalid={error ? "" : undefined}
    >
      <legend className="text-sm font-medium text-ink">{label}</legend>
      <div className={cn("mt-1.5 grid gap-2", cols)}>
        {options.map((o) => {
          const checked = value === o.value;
          return (
            <label
              key={String(o.value)}
              className={cn(
                "flex cursor-pointer flex-col rounded-xl border px-4 py-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-600/30",
                checked
                  ? "border-brand-700 bg-brand-50 text-brand-800"
                  : error
                    ? "border-red-400 bg-white text-ink hover:bg-wash"
                    : "border-line bg-white text-ink hover:border-brand-200 hover:bg-brand-50/50",
              )}
            >
              <input
                type="radio"
                name={id}
                className="sr-only"
                checked={checked}
                onChange={() => onChange(o.value)}
              />
              <span className="font-semibold">{o.label}</span>
              {o.hint && (
                <span className="mt-0.5 text-xs text-muted">{o.hint}</span>
              )}
            </label>
          );
        })}
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      <ErrorText id={id} error={error} />
    </fieldset>
  );
}

type CheckboxProps = {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  children: React.ReactNode;
};

export function Checkbox({
  id,
  checked,
  onChange,
  error,
  children,
}: CheckboxProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer gap-3 rounded-xl border p-4 text-sm leading-relaxed text-body",
          error
            ? "border-red-400 bg-red-50/40"
            : checked
              ? "border-brand-200 bg-brand-50/60"
              : "border-line bg-white",
        )}
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-5 shrink-0 accent-brand-700"
        />
        <span>{children}</span>
      </label>
      <ErrorText id={id} error={error} />
    </div>
  );
}
