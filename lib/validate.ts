// Pure validation helpers (no React / UI imports) so they are easy to unit test.
export interface AccountInput {
  name: string;
  email: string;
  phone: string;
  password: string;
  university: string;
}

export function validateAccount<T extends AccountInput>(v: T) {
  const e: Partial<Record<keyof T, string>> = {};
  if (v.name.trim().length < 3) e.name = "Please enter your full name";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email";
  if (v.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid mobile number";
  if (!v.university) e.university = "Select your university";
  if (v.password.length < 6) e.password = "Use at least 6 characters";
  return e;
}
