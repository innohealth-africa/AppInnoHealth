import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { isEmail, sendToFormspree } from "../../lib/forms";

// Sign-ups arrive in admin@innohealthafrica.org through the same Formspree form.
export function Newsletter({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "bad" | "failed">("idle");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isEmail(email)) return setState("bad");
    setState("sending");
    try {
      await sendToFormspree({ _subject: "New blog subscriber", form: "Blog newsletter signup", email: email.trim() });
      setState("done");
      setEmail("");
    } catch {
      setState("failed");
    }
  }

  return (
    <div className={`bg-mist ${compact ? "rounded-[28px] p-6" : "rounded-[26px] px-[18px] py-[22px]"}`}>
      <h2
        className={`m-0 font-display font-bold leading-[1.3] text-navy ${compact ? "mb-1.5 text-[19px]" : "mb-2 text-xl"}`}
      >
        New stories in your inbox
      </h2>
      <p className="m-0 mb-4 text-[13.5px] leading-[1.6] text-charcoal">
        {compact
          ? "One short email when we publish. No spam."
          : "One short email when we publish something new. No spam."}
      </p>
      {state === "done" ? (
        <p role="status" className="m-0 flex items-center gap-2 text-sm font-medium text-mint-ink">
          <CheckCircle2 size={18} aria-hidden="true" /> You're on the list. Thank you.
        </p>
      ) : (
        <form noValidate onSubmit={onSubmit}>
          <label className="mb-2.5 block">
            <span className="sr-only">Email address</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state === "bad") setState("idle");
              }}
              aria-invalid={state === "bad" ? true : undefined}
              className="h-[50px] w-full rounded-[14px] border border-field bg-white px-3.5 text-[15px] text-navy placeholder:text-[#8a93b3] focus:border-sky focus:outline-none focus:ring-2 focus:ring-care aria-[invalid=true]:border-[#c0392b]"
            />
          </label>
          {state === "bad" && (
            <p role="alert" className="m-0 mb-2.5 text-[12.5px] text-[#b3261e]">
              Enter a valid email address.
            </p>
          )}
          {state === "failed" && (
            <p role="alert" className="m-0 mb-2.5 text-[12.5px] text-[#b3261e]">
              That didn't go through. Please try again.
            </p>
          )}
          <button
            type="submit"
            disabled={state === "sending"}
            className="h-[50px] w-full rounded-full bg-navy text-[14.5px] font-semibold text-white hover:bg-steel disabled:opacity-70"
          >
            {state === "sending" ? "Subscribing…" : "Subscribe"}
          </button>
        </form>
      )}
    </div>
  );
}
