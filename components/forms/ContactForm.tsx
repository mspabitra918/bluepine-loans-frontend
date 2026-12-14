"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  Button,
  InputField,
  SelectField,
  TextareaField,
} from "@/components/ui";

const topics = [
  "General question",
  "My application",
  "Existing loan / payments",
  "Technical issue",
  "Other",
];

type Values = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const initialValues: Values = {
  name: "",
  email: "",
  phone: "",
  topic: topics[0],
  message: "",
};

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email))
    errors.email = "Please enter a valid email address.";
  if (v.phone && v.phone.replace(/\D/g, "").length !== 10)
    errors.phone = "Please enter a 10-digit US phone number.";
  if (v.message.trim().length < 10)
    errors.message = "Please include a few more details (10+ characters).";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Values])
      setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("submitting");
    // TODO: replace with a real API call, e.g. fetch(`${API_URL}/contact`, { method: "POST", body: JSON.stringify(values) })
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
    setValues(initialValues);
  };

  if (status === "success") {
    return (
      <div
        className="rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center"
        role="status"
      >
        <CheckCircle2 className="mx-auto size-12 text-brand-700" aria-hidden />
        <h3 className="mt-4 text-xl font-semibold text-ink">Message sent</h3>
        <p className="mt-2 text-body">
          Thanks for reaching out. Our team typically responds within one
          business day.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <InputField
          label="Full name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={onChange}
          error={errors.name}
        />
        <InputField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={onChange}
          error={errors.email}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <InputField
          label="Phone (optional)"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="(555) 555-5555"
          value={values.phone}
          onChange={onChange}
          error={errors.phone}
        />
        <SelectField
          label="Topic"
          name="topic"
          options={topics}
          value={values.topic}
          onChange={onChange}
        />
      </div>
      <TextareaField
        label="Message"
        name="message"
        value={values.message}
        onChange={onChange}
        error={errors.message}
      />
      <p className="text-xs text-muted">
        Please don&apos;t include sensitive information such as your Social
        Security number or bank account details.
      </p>
      <Button
        type="submit"
        size="lg"
        disabled={status === "submitting"}
        className="w-full sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
