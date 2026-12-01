import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Loader2, MapPin, MessageCircle, Phone, Smartphone } from "lucide-react";
import { NG_STATES, isEmail, normaliseNgPhone, sendToFormspree, todayISO } from "../../lib/forms";
import { SITE } from "../../lib/site";
import { ChoiceGroup, Consent, EmergencyNotice, Field, FieldError, FormStep, inputCls } from "./Fields";

const GENDERS = [
  { value: "Female", label: "Female" },
  { value: "Male", label: "Male" },
  { value: "Prefer not to say", label: "Prefer not to say" },
] as const;

// Values match the old form so the emails read the same as before
const TOPICS = [
  { value: "Maternal & Child Health", label: "Maternal & child health" },
  { value: "General", label: "General" },
  { value: "Specialist", label: "Specialist" },
  { value: "Nutrition", label: "Nutrition" },
  { value: "Mental Health", label: "Mental health" },
  { value: "Follow-up", label: "Follow-up" },
  { value: "Other", label: "Other" },
] as const;

const MODES = [
  { value: "Telemedicine", label: "Virtual", note: "Phone or video", Icon: Smartphone },
  { value: "In-person", label: "In person", note: "At a facility near you", Icon: MapPin },
] as const;

type Values = {
  full_name: string;
  phone: string;
  email: string;
  age: string;
  state: string;
  location: string;
  gender: string;
  appointment_type: string;
  consultation_type: string;
  reason: string;
  preferred_date: string;
  preferred_time: string;
  accurate: boolean;
  consent: boolean;
};

const EMPTY: Values = {
  full_name: "",
  phone: "",
  email: "",
  age: "",
  state: "",
  location: "",
  gender: "",
  appointment_type: "Telemedicine",
  consultation_type: "",
  reason: "",
  preferred_date: "",
  preferred_time: "",
  accurate: false,
  consent: false,
};

type Errors = Partial<Record<keyof Values, string>>;

// Field order on screen, so we can jump to the first problem
const ORDER: (keyof Values)[] = [
  "full_name", "phone", "email", "age", "state", "gender", "appointment_type",
  "consultation_type", "reason", "preferred_date", "accurate", "consent",
];

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.full_name.trim().length < 2) e.full_name = "Please enter your full name.";
  if (!normaliseNgPhone(v.phone)) e.phone = "Enter a Nigerian mobile number, e.g. 801 234 5678.";
  if (!isEmail(v.email)) e.email = "Enter a valid email address.";
  const age = Number(v.age);
  if (v.age === "" || !Number.isInteger(age) || age < 0 || age > 120) e.age = "Enter your age in years.";
  if (!v.state) e.state = "Choose your state.";
  if (!v.gender) e.gender = "Please choose one.";
  if (!v.appointment_type) e.appointment_type = "Choose virtual or in person.";
  if (!v.consultation_type) e.consultation_type = "Choose what the consultation is about.";
  if (v.reason.trim().length < 10) e.reason = "Tell us a little more (at least a few words).";
  if (v.preferred_date && v.preferred_date < todayISO()) e.preferred_date = "Pick today or a later date.";
  if (!v.accurate) e.accurate = "Please confirm your details are accurate.";
  if (!v.consent) e.consent = "We need your consent to arrange a consultation.";
  return e;
}

export function PatientForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(v);
    setErrors(e);
    const first = ORDER.find((k) => e[k]);
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.closest("div,fieldset")?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
      return;
    }
    // Bots fill hidden fields; people don't.
    if (trap.current?.value) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      await sendToFormspree({
        _subject: `New consultation request: ${v.full_name.trim()}`,
        form: "Patient consultation request",
        full_name: v.full_name.trim(),
        phone: normaliseNgPhone(v.phone) ?? v.phone,
        email: v.email.trim(),
        age: v.age,
        gender: v.gender,
        state: v.state,
        location: v.location.trim() || "Not given",
        appointment_type: v.appointment_type,
        consultation_type: v.consultation_type,
        reason: v.reason.trim(),
        preferred_date: v.preferred_date || "Any",
        preferred_time: v.preferred_time || "Any",
        info_accurate: "Yes",
        consent_to_consultation: "Yes",
      });
      setStatus("sent");
      setV(EMPTY);
      formRef.current?.closest("section,div")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setStatus("failed");
    }
  }

  const err = (k: keyof Values) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint-soft">
          <CheckCircle2 size={30} className="text-mint-ink" aria-hidden="true" />
        </span>
        <h3 className="m-0 font-display text-2xl font-bold text-navy">Request received. Thank you.</h3>
        <p className="m-0 text-[15px] leading-[1.65] text-charcoal">
          Someone from our team will call, WhatsApp or email you to confirm the details and connect you with a health
          professional. If anything is urgent, go to the nearest hospital or call 112.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-steel"
          >
            <MessageCircle size={18} className="text-mint" aria-hidden="true" /> Chat on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex h-12 items-center rounded-full border-[1.5px] border-frost px-5 text-sm font-semibold text-navy hover:border-navy"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-label="Request a consultation">
      <EmergencyNotice />

      {/* Honeypot: hidden from people, tempting for spam bots */}
      <input ref={trap} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <FormStep n={1}>ABOUT YOU</FormStep>
      <div className="flex flex-col gap-3.5">
        <div className="grid gap-3.5 lg:grid-cols-2 lg:gap-3">
          <Field label="Full name *" htmlFor="full_name" error={errors.full_name}>
            <input
              id="full_name"
              name="full_name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Aisha Bello"
              value={v.full_name}
              onChange={(e) => set("full_name", e.target.value)}
              className={inputCls}
              {...err("full_name")}
            />
          </Field>
          <Field label="Phone number *" htmlFor="phone" error={errors.phone}>
            <span
              className={`flex h-[50px] overflow-hidden rounded-[14px] border bg-paper focus-within:border-sky focus-within:ring-2 focus-within:ring-care ${
                errors.phone ? "border-[#c0392b]" : "border-field"
              }`}
            >
              <span className="flex items-center border-r border-field bg-[#F1F5FF] px-3 text-sm font-medium text-steel">
                +234
              </span>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="801 234 5678"
                value={v.phone}
                onChange={(e) => set("phone", e.target.value)}
                className="min-w-0 flex-1 border-0 bg-transparent px-3 text-[15px] text-navy placeholder:text-[#8a93b3] focus:outline-none"
                {...err("phone")}
              />
            </span>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3 lg:gap-3">
          <Field label="Email *" htmlFor="email" error={errors.email} className="col-span-2 lg:col-span-1">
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
          <Field label="Age *" htmlFor="age" error={errors.age}>
            <input
              id="age"
              name="age"
              type="number"
              inputMode="numeric"
              min={0}
              max={120}
              placeholder="28"
              value={v.age}
              onChange={(e) => set("age", e.target.value)}
              className={inputCls}
              {...err("age")}
            />
          </Field>
          <Field label="State *" htmlFor="state" error={errors.state}>
            <select
              id="state"
              name="state"
              value={v.state}
              onChange={(e) => set("state", e.target.value)}
              className={`${inputCls} px-2.5 ${v.state ? "" : "text-[#8a93b3]"}`}
              {...err("state")}
            >
              <option value="" disabled>
                Choose
              </option>
              {NG_STATES.map((s) => (
                <option key={s} value={s} className="text-navy">
                  {s}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Town or LGA (optional)" htmlFor="location">
          <input
            id="location"
            name="location"
            type="text"
            autoComplete="address-level2"
            placeholder="e.g. Zaria"
            value={v.location}
            onChange={(e) => set("location", e.target.value)}
            className={inputCls}
          />
        </Field>

        <ChoiceGroup
          legend="Gender *"
          name="gender"
          variant="box"
          options={GENDERS.map((g) => ({ ...g }))}
          value={v.gender}
          onChange={(x) => set("gender", x)}
          error={errors.gender}
        />
      </div>

      <FormStep n={2} className="mt-[26px]">
        YOUR CONSULTATION
      </FormStep>
      <div className="flex flex-col gap-3.5">
        <fieldset className="m-0 border-0 p-0">
          <legend className="sr-only">How would you like to be seen?</legend>
          <div className="grid grid-cols-2 gap-2.5">
            {MODES.map(({ value, label, note, Icon }) => {
              const on = v.appointment_type === value;
              return (
                <label
                  key={value}
                  className={`flex cursor-pointer flex-col gap-2 rounded-2xl p-3.5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sky ${
                    on ? "border-2 border-navy bg-[#F4F7FF]" : "border border-field bg-white hover:border-sky"
                  }`}
                >
                  <input
                    type="radio"
                    name="appointment_type"
                    value={value}
                    checked={on}
                    onChange={() => set("appointment_type", value)}
                    className="sr-only"
                  />
                  <Icon size={22} className={on ? "text-navy" : "text-steel"} aria-hidden="true" />
                  <span className="text-[13.5px] font-semibold text-navy">{label}</span>
                  <span className="text-[11.5px] leading-[1.4] text-body">{note}</span>
                </label>
              );
            })}
          </div>
          <FieldError id="appointment_type-err" msg={errors.appointment_type} />
        </fieldset>

        <ChoiceGroup
          legend="What is it about? *"
          name="consultation_type"
          options={TOPICS.map((t) => ({ ...t }))}
          value={v.consultation_type}
          onChange={(x) => set("consultation_type", x)}
          error={errors.consultation_type}
        />

        <Field label="Tell us a little more *" htmlFor="reason" error={errors.reason}>
          <textarea
            id="reason"
            name="reason"
            rows={4}
            placeholder="e.g. I am 6 months pregnant and want advice on my diet"
            value={v.reason}
            onChange={(e) => set("reason", e.target.value)}
            className={`${inputCls} h-auto resize-y py-3`}
            {...err("reason")}
          />
        </Field>

        <div className="grid grid-cols-2 gap-2.5">
          <Field label="Preferred date" htmlFor="preferred_date" error={errors.preferred_date}>
            <input
              id="preferred_date"
              name="preferred_date"
              type="date"
              min={todayISO()}
              value={v.preferred_date}
              onChange={(e) => set("preferred_date", e.target.value)}
              className={`${inputCls} px-2.5 text-sm`}
              {...err("preferred_date")}
            />
          </Field>
          <Field label="Preferred time" htmlFor="preferred_time">
            <input
              id="preferred_time"
              name="preferred_time"
              type="time"
              value={v.preferred_time}
              onChange={(e) => set("preferred_time", e.target.value)}
              className={`${inputCls} px-2.5 text-sm`}
            />
          </Field>
        </div>
      </div>

      <div className="mb-5 mt-6 flex flex-col gap-3 border-t border-line pt-[18px]">
        <Consent name="accurate" checked={v.accurate} onChange={(x) => set("accurate", x)} error={errors.accurate}>
          The information I've given is accurate.
        </Consent>
        <Consent name="consent" checked={v.consent} onChange={(x) => set("consent", x)} error={errors.consent}>
          I agree to the{" "}
          <Link to="/privacy" target="_blank" className="font-medium text-pulse underline underline-offset-2">
            privacy policy
          </Link>{" "}
          and consent to a consultation.
        </Consent>
      </div>

      {status === "failed" && (
        <div role="alert" className="mb-4 rounded-2xl bg-[#FDECEA] px-4 py-3 text-[13px] leading-normal text-[#7a1c14]">
          Sorry, your request didn't go through. Check your internet connection and try again, or reach us directly on{" "}
          <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            WhatsApp
          </a>{" "}
          or{" "}
          <a href={SITE.phoneHref} className="font-semibold underline">
            {SITE.phoneDisplay}
          </a>
          .
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-navy text-[15.5px] font-semibold text-white transition-colors hover:bg-steel disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <Loader2 size={18} className="animate-spin text-mint" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            Send my request <ArrowRight size={18} strokeWidth={2.4} className="text-mint" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs leading-normal text-muted">
        We'll contact you by phone or email to confirm.{" "}
        <a href={SITE.phoneHref} className="inline-flex items-center gap-1 font-medium text-navy">
          <Phone size={12} aria-hidden="true" /> {SITE.phoneDisplay}
        </a>
      </p>
    </form>
  );
}
