import { cn } from "@/lib/cn";

const control =
  "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-600/30";

type FieldWrapperProps = {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
};

function FieldWrapper({ label, name, error, children }: FieldWrapperProps) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  error?: string;
};

export function InputField({
  label,
  name,
  error,
  className,
  ...props
}: InputProps) {
  return (
    <FieldWrapper label={label} name={name} error={error}>
      <input
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          control,
          error ? "border-red-400" : "border-line focus:border-brand-600",
          className,
        )}
        {...props}
      />
    </FieldWrapper>
  );
}

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  name: string;
  error?: string;
};

export function TextareaField({
  label,
  name,
  error,
  className,
  ...props
}: TextareaProps) {
  return (
    <FieldWrapper label={label} name={name} error={error}>
      <textarea
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          control,
          "min-h-32",
          error ? "border-red-400" : "border-line focus:border-brand-600",
          className,
        )}
        {...props}
      />
    </FieldWrapper>
  );
}

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  name: string;
  error?: string;
  options: string[];
};

export function SelectField({
  label,
  name,
  error,
  options,
  className,
  ...props
}: SelectProps) {
  return (
    <FieldWrapper label={label} name={name} error={error}>
      <select
        id={name}
        name={name}
        aria-invalid={!!error}
        className={cn(
          control,
          error ? "border-red-400" : "border-line focus:border-brand-600",
          className,
        )}
        {...props}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}
