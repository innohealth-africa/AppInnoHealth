import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { isEmail, sendToFormspree } from "../../lib/forms";
import { ChoiceGroup, Consent, Field, SendFailed, SentNotice, SubmitButton, focusFirstError, inputCls } from "./Fields";

export const CONTACT_TOPICS = ["General", "Partnership", "Funding & grants", "Media & press", "Careers"];

type Values = { topic: string; name: string; email: string; organisation: string; message: string; consent: boolean };
type Errors = Partial<Record<keyof Values, string>>;
const ORDER: (keyof Values)[] = ["topic", "name", "email", "message", "consent"];

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.topic) e.topic = "Choose what your message is about.";
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!isEmail(v.email)) e.email = "Enter a valid email address so we can reply.";
  if (v.message.trim().length < 10) e.message = "Please write a short message (a few words at least).";
  if (!v.consent) e.consent = "Please agree to the privacy policy.";
  return e;
}

export function ContactForm({ initialTopic = "General" }: { initialTopic?: string }) {
  const start = (t: string): Values => ({
    topic: CONTACT_TOPICS.includes(t) ? t : "General",
    name: "",
    email: "",
    organisation: "",
    message: "",
    consent: false,
  });
  const [v, setV] = useState<Values>(() => start(initialTopic));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);

  // A link like /contact?topic=Partnership picks the topic for the visitor
  useEffect(() => {
    if (CONTACT_TOPICS.includes(initialTopic)) setV((p) => ({ ...p, topic: initialTopic }));
  }, [initialTopic]);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };
  const err = (k: keyof Values) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(v);
    setErrors(e);
    if (focusFirstError(formRef.current, ORDER, e)) return;
    if (trap.current?.value) return setStatus("sent");
    setStatus("sending");
    try {
      await sendToFormspree({
        _subject: `New message (${v.topic}) from ${v.name.trim()}`,
        _replyto: v.email.trim(),
        form: "Contact page message",
        topic: v.topic,
        name: v.name.trim(),
        email: v.email.trim(),
        organisation: v.organisation.trim() || "Not given",
        message: v.message.trim(),
        agreed_privacy_policy: "Yes",
      });
      setStatus("sent");
      setV(start("General"));
      formRef.current?.parentElement?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <SentNotice title="Message sent. Thank you." onAgain={() => setStatus("idle")} againLabel="Send another message">
        We've got your message and will reply by email. If it's urgent, call or WhatsApp us on the number on this page.
      </SentNotice>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-label="Send us a message">
      <input
        ref={trap}
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-3.5">
        <ChoiceGroup
          legend="What is it about? *"
          name="topic"
          options={CONTACT_TOPICS.map((t) => ({ value: t, label: t }))}
          value={v.topic}
          onChange={(x) => set("topic", x)}
          error={errors.topic}
        />
        <div className="grid gap-3.5 lg:grid-cols-2 lg:gap-3">
          <Field label="Full name *" htmlFor="name" error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={v.name}
              onChange={(e) => set("name", e.target.value)}
              className={inputCls}
              {...err("name")}
            />
          </Field>
          <Field label="Email *" htmlFor="email" error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={v.email}
              onChange={(e) => set("email", e.target.value)}
              className={inputCls}
              {...err("email")}
            />
          </Field>
        </div>
        <Field label="Organisation" htmlFor="organisation">
          <input
            id="organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            placeholder="Optional"
            value={v.organisation}
            onChange={(e) => set("organisation", e.target.value)}
            className={inputCls}
          />
        </Field>
        <Field label="Message *" htmlFor="message" error={errors.message}>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="How can we help?"
            value={v.message}
            onChange={(e) => set("message", e.target.value)}
            className={`${inputCls} h-auto resize-y py-3`}
            {...err("message")}
          />
        </Field>
        <Consent name="consent" checked={v.consent} onChange={(x) => set("consent", x)} error={errors.consent}>
          I agree to the{" "}
          <Link to="/privacy" target="_blank" className="font-medium text-pulse underline underline-offset-2">
            privacy policy
          </Link>
          .
        </Consent>
      </div>
      <div className="mt-5">
        {status === "failed" && <SendFailed what="message" />}
        <SubmitButton sending={status === "sending"}>Send message</SubmitButton>
      </div>
    </form>
  );
}
