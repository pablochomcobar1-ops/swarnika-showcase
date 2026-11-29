import type { ReactNode } from "react";

export const inputCls = [
  "h-12 w-full rounded-card border border-border bg-background/60 px-4",
  "text-body01 text-foreground placeholder:text-foreground-subtle/70",
  "transition-colors duration-200 hover:border-foreground/25 focus:border-brand focus-visible:outline-offset-1",
  "aria-[invalid=true]:border-error",
].join(" ");

/** Label + control + hint + error, wired together for screen readers (`aria-describedby`). */
export function Field({
  id,
  label,
  hint,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-caption01 uppercase text-foreground-secondary">
        <span>{label}</span>
        {optional && <span className="normal-case tracking-normal text-foreground-subtle">optional</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-caption01 normal-case tracking-normal text-foreground-subtle">
          {hint}
        </p>
      )}
      <FieldError id={id} error={error} />
    </div>
  );
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-1.5 flex items-center gap-2 text-body02 text-error">
      <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-error" />
      {error}
    </p>
  );
}

/** aria-describedby for a control: its error if there is one, else its hint. */
export const describedBy = (id: string, error?: string, hint?: boolean) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);
