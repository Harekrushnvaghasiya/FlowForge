// Shared validation rules for the sign-in and sign-up forms (client + API routes).
export const MIN_PASSWORD_LENGTH = 6;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface AuthFieldErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export function normalizeEmail(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function validateEmail(value: unknown): string | undefined {
  const email = normalizeEmail(value);
  if (!email) return "Email is required.";
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
  return undefined;
}

export function validatePassword(value: unknown): string | undefined {
  if (typeof value !== "string" || !value) return "Password is required.";
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  return undefined;
}

export function validateSignInInput(input: {
  email?: unknown;
  password?: unknown;
}): AuthFieldErrors {
  const fieldErrors: AuthFieldErrors = {};

  const emailError = validateEmail(input.email);
  if (emailError) fieldErrors.email = emailError;

  if (typeof input.password !== "string" || !input.password) {
    fieldErrors.password = "Password is required.";
  }

  return fieldErrors;
}

export function validateSignUpInput(input: {
  email?: unknown;
  password?: unknown;
  confirmPassword?: unknown;
}): AuthFieldErrors {
  const fieldErrors: AuthFieldErrors = {};

  const emailError = validateEmail(input.email);
  if (emailError) fieldErrors.email = emailError;

  const passwordError = validatePassword(input.password);
  if (passwordError) fieldErrors.password = passwordError;

  if (!fieldErrors.password && input.confirmPassword !== input.password) {
    fieldErrors.confirmPassword = "Passwords do not match.";
  }

  return fieldErrors;
}
