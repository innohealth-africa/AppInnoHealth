import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { NG_STATES, isEmail, normaliseNgPhone, sendToFormspree } from "../../lib/forms";
import {
  ChoiceGroup,
  Consent,
  Field,
  FormStep,
  PhoneField,
  SendFailed,
  SentNotice,
  SubmitButton,
  focusFirstError,
  inputCls,
} from "./Fields";

const ROLES = [
  { value: "Doctor", label: "Doctor" },
  { value: "Nurse", label: "Nurse" },
  { value: "Midwife", label: "Midwife" },
  { value: "Other", label: "Other" },
];

// Field names follow the old doctor form so the emails read the same as before
type Values = {
  doctor_full_name: string;
  doctor_phone: string;
  doctor_email: string;
  doctor_state: string;
  location: string;
  role: string;
  specialty: string;
  experience: string;
  registration_number: string;
  doctor_bio: string;
  accurate: boolean;
  confirm: boolean;
};

const EMPTY: Values = {
  doctor_full_name: "",
  doctor_phone: "",
  doctor_email: "",
  doctor_state: "",
  location: "",
  role: "",
  specialty: "",
  experience: "",
  registration_number: "",
  doctor_bio: "",
  accurate: false,
  confirm: false,
};

type Errors = Partial<Record<keyof Values, string>>;

const ORDER: (keyof Values)[] = [
  "doctor_full_name",
  "doctor_phone",
  "doctor_email",
  "doctor_state",
  "role",
  "specialty",
  "experience",
  "registration_number",
  "accurate",
  "confirm",
];

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.doctor_full_name.trim().length < 2) e.doctor_full_name = "Please enter your full name.";
  if (!normaliseNgPhone(v.doctor_phone)) e.doctor_phone = "Enter a Nigerian mobile number, e.g. 801 234 5678.";
  if (!isEmail(v.doctor_email)) e.doctor_email = "Enter a valid email address.";
  if (!v.doctor_state) e.doctor_state = "Choose your state.";
  if (!v.role) e.role = "Choose your profession.";
  if (v.specialty.trim().length < 2) e.specialty = "Tell us your specialty or area of practice.";
  const yrs = Number(v.experience);
  if (v.experience === "" || !Number.isInteger(yrs) || yrs < 0 || yrs > 60)
    e.experience = "Enter your years of experience.";
  if (v.registration_number.trim().length < 3) e.registration_number = "Enter your licence or registration number.";
  if (!v.accurate) e.accurate = "Please confirm your details are accurate.";
  if (!v.confirm) e.confirm = "Please agree to the privacy policy and code of conduct.";
  return e;
}

export function DoctorForm() {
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
    if (focusFirstError(formRef.current, ORDER, e)) return;
    if (trap.current?.value) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      await sendToFormspree({
        _subject: `New professional registration: ${v.doctor_full_name.trim()} (${v.role})`,
        form: "Health professional registration",
        doctor_full_name: v.doctor_full_name.trim(),
        role: v.role,
        doctor_phone: normaliseNgPhone(v.doctor_phone) ?? v.doctor_phone,
        doctor_email: v.doctor_email.trim(),
        doctor_state: v.doctor_state,
        location: v.location.trim() || "Not given",
        specialty: v.specialty.trim(),
        experience: `${v.experience} years`,
        registration_number: v.registration_number.trim(),
        doctor_bio: v.doctor_bio.trim() || "Not given",
        info_accurate: "Yes",
        agreed_privacy_and_code_of_conduct: "Yes",
      });
      setStatus("sent");
      setV(EMPTY);
      formRef.current?.parentElement?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setStatus("failed");
    }
  }

  const err = (k: keyof Values) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});

  if (status === "sent") {
    return (
      <SentNotice
        title="Thank you for registering."
        onAgain={() => setStatus("idle")}
        againLabel="Register someone else"
      >
        We'll verify your licence and details, then reach out to book a short onboarding call. Keep an eye on your phone
        and email.
      </SentNotice>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-label="Join the network">
      <input
        ref={trap}
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <FormStep n={1}>YOUR DETAILS</FormStep>
      <div className="flex flex-col gap-3.5">
        <div className="grid gap-3.5 lg:grid-cols-2 lg:gap-3">
          <Field label="Full name *" htmlFor="doctor_full_name" error={errors.doctor_full_name}>
            <input
              id="doctor_full_name"
              name="doctor_full_name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Dr. Ibrahim Musa"
              value={v.doctor_full_name}
              onChange={(e) => set("doctor_full_name", e.target.value)}
              className={inputCls}
              {...err("doctor_full_name")}
            />
          </Field>
          <PhoneField
            id="doctor_phone"
            value={v.doctor_phone}
            onChange={(x) => set("doctor_phone", x)}
            error={errors.doctor_phone}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3 lg:gap-3">
          <Field
            label="Email *"
            htmlFor="doctor_email"
            error={errors.doctor_email}
            className="col-span-2 lg:col-span-1"
          >
            <input
              id="doctor_email"
              name="doctor_email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={v.doctor_email}
              onChange={(e) => set("doctor_email", e.target.value)}
              className={inputCls}
              {...err("doctor_email")}
            />
          </Field>
          <Field label="State *" htmlFor="doctor_state" error={errors.doctor_state}>
            <select
              id="doctor_state"
              name="doctor_state"
              value={v.doctor_state}
              onChange={(e) => set("doctor_state", e.target.value)}
              className={`${inputCls} px-2.5 ${v.doctor_state ? "" : "text-[#8a93b3]"}`}
              {...err("doctor_state")}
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
          <Field label="City / town" htmlFor="location">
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
        </div>
      </div>

      <FormStep n={2} className="mt-[26px]">
        YOUR PRACTICE
      </FormStep>
      <div className="flex flex-col gap-3.5">
        <ChoiceGroup
          legend="I am a *"
          name="role"
          variant="grid"
          options={ROLES}
          value={v.role}
          onChange={(x) => set("role", x)}
          error={errors.role}
        />

        <div className="grid grid-cols-2 gap-2.5 lg:gap-3">
          <Field label="Specialty *" htmlFor="specialty" error={errors.specialty}>
            <input
              id="specialty"
              name="specialty"
              type="text"
              placeholder="e.g. Obstetrics"
              value={v.specialty}
              onChange={(e) => set("specialty", e.target.value)}
              className={inputCls}
              {...err("specialty")}
            />
          </Field>
          <Field label="Years of experience *" htmlFor="experience" error={errors.experience}>
            <input
              id="experience"
              name="experience"
              type="number"
              inputMode="numeric"
              min={0}
              max={60}
              placeholder="5"
              value={v.experience}
              onChange={(e) => set("experience", e.target.value)}
              className={inputCls}
              {...err("experience")}
            />
          </Field>
        </div>

        <Field label="Licence / registration number *" htmlFor="registration_number" error={errors.registration_number}>
          <input
            id="registration_number"
            name="registration_number"
            type="text"
            placeholder="MDCN, NMCN or council number"
            value={v.registration_number}
            onChange={(e) => set("registration_number", e.target.value)}
            className={inputCls}
            {...err("registration_number")}
          />
          <span className="text-xs text-muted">We use this only to verify your registration.</span>
        </Field>

        <Field label="A short bio" htmlFor="doctor_bio">
          <textarea
            id="doctor_bio"
            name="doctor_bio"
            rows={4}
            placeholder="Your experience, areas of expertise and why you'd like to join"
            value={v.doctor_bio}
            onChange={(e) => set("doctor_bio", e.target.value)}
            className={`${inputCls} h-auto resize-y py-3`}
          />
        </Field>
      </div>

      <div className="mb-5 mt-6 flex flex-col gap-3 border-t border-line pt-[18px]">
        <Consent name="accurate" checked={v.accurate} onChange={(x) => set("accurate", x)} error={errors.accurate}>
          The information I've given is accurate.
        </Consent>
        <Consent name="confirm" checked={v.confirm} onChange={(x) => set("confirm", x)} error={errors.confirm}>
          I agree to the{" "}
          <Link to="/privacy" target="_blank" className="font-medium text-pulse underline underline-offset-2">
            privacy policy
          </Link>{" "}
          and the InnoHealth{" "}
          <Link to="/terms#code-of-conduct" target="_blank" className="font-medium text-pulse underline underline-offset-2">
            code of conduct
          </Link>
          .
        </Consent>
      </div>

      {status === "failed" && <SendFailed what="registration" />}
      <SubmitButton sending={status === "sending"}>Join the network</SubmitButton>
      <p className="mt-3 text-center text-xs leading-normal text-muted">We'll review your details and get in touch.</p>
    </form>
  );
}
