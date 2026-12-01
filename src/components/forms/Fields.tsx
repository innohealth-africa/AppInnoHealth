import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

// Building blocks shared by the patient and professional forms.

export const inputCls =
  "h-[50px] w-full rounded-[14px] border border-field bg-paper px-3.5 text-[15px] text-navy placeholder:text-[#8a93b3] focus:border-sky focus:outline-none focus:ring-2 focus:ring-care aria-[invalid=true]:border-[#c0392b]";

export function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <span id={id} role="alert" className="text-[12.5px] font-normal text-[#b3261e]">
      {msg}
    </span>
  );
}

export function Field({
  label,
  htmlFor,
  error,
  children,
  className = "",
}: {
  label: ReactNode;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      <label htmlFor={htmlFor} className="text-[13px] font-medium text-navy">
        {label}
      </label>
      {children}
      <FieldError id={`${htmlFor}-err`} msg={error} />
    </div>
  );
}

// Numbered group heading inside a form, e.g. "1 ABOUT YOU"
export function FormStep({ n, children, className = "" }: { n: number; children: ReactNode; className?: string }) {
  return (
    <p className={`mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.6px] text-pulse ${className}`}>
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mist text-[11px]">{n}</span>
      {children}
    </p>
  );
}

export function EmergencyNotice() {
  return (
    <div className="mb-[22px] flex items-start gap-2.5 rounded-2xl bg-[#FFF4E5] px-3.5 py-3">
      <AlertTriangle size={18} className="mt-px shrink-0 text-[#9A4A00]" strokeWidth={2.2} aria-hidden="true" />
      <span className="text-[12.5px] leading-normal text-[#5C2E00]">
        <strong className="font-semibold">Not for emergencies.</strong> If you or your baby need urgent care, go to the
        nearest hospital or call 112.
      </span>
    </div>
  );
}

// A row of pill or box options that behave like radio buttons.
export function ChoiceGroup<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  error,
  variant = "pill",
}: {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T | "";
  onChange: (v: T) => void;
  error?: string;
  variant?: "pill" | "box";
}) {
  const box = variant === "box";
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0" aria-describedby={error ? `${name}-err` : undefined}>
      <legend className="mb-2 p-0 text-[13px] font-medium text-navy">{legend}</legend>
      <div className={box ? "flex gap-2" : "flex flex-wrap gap-2"}>
        {options.map((o) => {
          const on = value === o.value;
          return (
            <label
              key={o.value}
              className={`flex cursor-pointer items-center justify-center border text-[13px] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sky ${
                box ? "h-11 flex-1 rounded-xl px-2 text-center leading-tight" : "h-10 rounded-full px-3.5"
              } ${on ? "border-navy bg-navy text-white" : "border-field bg-white text-steel hover:border-sky"}`}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={on}
                onChange={() => onChange(o.value)}
                className="sr-only"
              />
              {o.label}
            </label>
          );
        })}
      </div>
      <FieldError id={`${name}-err`} msg={error} />
    </fieldset>
  );
}

export function Consent({
  name,
  checked,
  onChange,
  error,
  children,
}: {
  name: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-normal text-steel">
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-err` : undefined}
          className="m-0 h-5 w-5 shrink-0 accent-navy"
        />
        <span>{children}</span>
      </label>
      <FieldError id={`${name}-err`} msg={error} />
    </div>
  );
}
