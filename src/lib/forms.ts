// Shared bits for the patient and professional forms.

// All forms post here. The address that receives the emails is set in the
// Formspree dashboard (admin@innohealthafrica.org), not in this code.
export const FORMSPREE_URL = "https://formspree.io/f/meegakzy";

// The 36 states plus the FCT, in alphabetical order.
export const NG_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT (Abuja)", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
  "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto",
  "Taraba", "Yobe", "Zamfara",
] as const;

// Turns what people type ("0803 123 4567", "+2348031234567", "803-123-4567")
// into +234XXXXXXXXXX. Returns null when it isn't a valid Nigerian mobile number.
export function normaliseNgPhone(input: string): string | null {
  let d = input.replace(/\D/g, "");
  if (d.startsWith("234")) d = d.slice(3);
  if (d.startsWith("0")) d = d.slice(1);
  if (!/^[789]\d{9}$/.test(d)) return null;
  return `+234${d}`;
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

// Today's date as YYYY-MM-DD in the visitor's own timezone, for date inputs.
export function todayISO() {
  const n = new Date();
  const m = String(n.getMonth() + 1).padStart(2, "0");
  const d = String(n.getDate()).padStart(2, "0");
  return `${n.getFullYear()}-${m}-${d}`;
}

export async function sendToFormspree(data: Record<string, string>) {
  const res = await fetch(FORMSPREE_URL, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
}
