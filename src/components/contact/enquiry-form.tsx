"use client";

import { type FormEvent, startTransition, useActionState, useId } from "react";

import { type EnquiryField, type EnquiryState, sendEnquiry } from "@/app/contact/actions";
import { Button } from "@/components/ui";
import { enquiry } from "@/content/contact";
import { cn } from "@/lib/cn";

const initialState: EnquiryState = { status: "idle" };

/*
 * Project enquiry form (Figma "Project enquiry form", right column).
 * Desktop and tablet: 78px fields with 20px text. Mobile (375 frame): 48px
 * fields, 14px bold labels and the #2A2A2A surface.
 */
export function EnquiryForm() {
  const [state, action, pending] = useActionState(sendEnquiry, initialState);
  const errors = state.status === "invalid" ? state.errors : {};
  const { fields } = enquiry;

  // React resets uncontrolled fields after a form action; submitting through a
  // transition instead keeps what the visitor typed when validation fails.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  };

  if (state.status === "sent") {
    return (
      <div role="status" className="flex flex-col gap-4">
        <p className="text-3xl font-bold md:font-medium">Thank you. Your enquiry is on its way.</p>
        <p className="text-md text-fg-muted">We reply within one working day.</p>
      </div>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} className="flex flex-col gap-[3.75rem]">
      <p className="text-3xl font-bold md:font-medium">{enquiry.lead}</p>

      <div className="grid gap-x-10 gap-y-[1.375rem] md:gap-y-10 lg:grid-cols-2">
        <TextField name="name" autoComplete="name" required {...fields.name} error={errors.name} />
        <TextField name="email" type="email" autoComplete="email" required {...fields.email} error={errors.email} />
        <TextField name="company" autoComplete="organization" {...fields.company} />
        <TextField name="website" type="url" autoComplete="url" {...fields.website} error={errors.website} />
      </div>

      <div
        role="group"
        aria-labelledby="services-label"
        aria-describedby="services-hint"
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2.5">
          <p id="services-label" className="text-xl font-bold md:font-medium">
            {enquiry.services.label}
          </p>
          <p id="services-hint" className="text-md font-medium text-fg-muted md:font-regular">
            {enquiry.services.hint}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:flex-col lg:gap-y-3.5">
          {enquiry.services.rows.map((row, i) => (
            <div key={i} className="contents lg:flex lg:gap-3">
              {row.map((option) => (
                <Chip key={option} type="checkbox" name="services" value={option} />
              ))}
            </div>
          ))}
        </div>
        <FieldError message={errors.services} />
      </div>

      <div role="radiogroup" aria-labelledby="budget-label" className="flex flex-col gap-[1.125rem]">
        <p id="budget-label" className="text-xl font-bold md:font-medium">
          {enquiry.budget.label}
        </p>
        <div className="flex flex-wrap gap-3">
          {enquiry.budget.options.map((option) => (
            <Chip key={option} type="radio" name="budget" value={option} />
          ))}
        </div>
      </div>

      <TextArea name="message" required {...fields.message} error={errors.message} />

      <div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={errors.consent ? true : undefined}
            className="peer sr-only"
          />
          <span
            aria-hidden
            className="flex size-6 shrink-0 items-center justify-center rounded-[3px] border-[0.75px] border-neutral-350 bg-white text-neutral-900 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white peer-checked:[&>svg]:opacity-100"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="opacity-0">
              <path d="m5 12 5 5 9-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="text-md font-medium text-fg-muted md:font-regular">{enquiry.consent}</span>
        </label>
        <FieldError message={errors.consent} />
      </div>

      {/* Honeypot for bots: hidden from people and assistive technology. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="company_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-center">
          <Button
            type="submit"
            size="lg"
            disabled={pending}
            className="w-full font-bold text-fg md:font-medium lg:w-auto"
          >
            {pending ? "Sending…" : enquiry.submit}
          </Button>
          <p className="text-md font-medium text-fg-muted md:font-regular lg:flex-1">{enquiry.reassurance}</p>
        </div>
        <p role="status" className="text-md text-fg empty:hidden">
          {state.status === "unavailable" ? state.message : ""}
        </p>
      </div>
    </form>
  );
}

type FieldProps = {
  name: EnquiryField | "company";
  label: string;
  placeholder: string;
  error?: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
};

const labelClass = "text-xs font-bold text-fg md:text-md md:font-medium";
const boxClass =
  "w-full border border-neutral-700 text-fg placeholder:text-neutral-400 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-invalid:border-action";

function TextField({ name, label, placeholder, error, required, type = "text", autoComplete }: FieldProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2 md:gap-3.5">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          boxClass,
          // Mobile: 48px field inset 4px, 14px medium text on #2A2A2A.
          "mx-1 my-1 h-12 w-[calc(100%-0.5rem)] rounded-[4px] bg-neutral-830 px-3 text-xs font-medium",
          // Tablet and desktop: 78px field, 20px text on #1F1F1F.
          "md:mx-0 md:my-0 md:h-[4.875rem] md:w-full md:rounded-sm md:bg-neutral-860 md:px-[1.375rem] md:text-xl md:font-regular",
        )}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function TextArea({ name, label, placeholder, error, required }: FieldProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-3.5">
      <label htmlFor={id} className="text-md font-bold text-fg md:font-medium">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        required={required}
        placeholder={placeholder}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          boxClass,
          "h-[9.125rem] resize-y rounded-sm bg-neutral-860 p-[1.375rem] text-xl font-medium md:font-regular",
        )}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function Chip({ type, name, value }: { type: "checkbox" | "radio"; name: string; value: string }) {
  return (
    <label className="cursor-pointer">
      <input type={type} name={name} value={value} className="peer sr-only" />
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-pill bg-fade-neutral px-3 py-1 text-2xs font-bold whitespace-nowrap text-fg md:font-medium",
          "transition-colors duration-(--duration-fast) ease-standard",
          // Selected state is not drawn in Figma: uses the brand pink (pending approval).
          "peer-checked:bg-action",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white",
        )}
      >
        {value}
      </span>
    </label>
  );
}

function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-xs text-action">
      {message}
    </p>
  );
}
