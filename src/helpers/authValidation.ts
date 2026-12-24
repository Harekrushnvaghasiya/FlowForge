// Shared validation rules for the sign-in and sign-up forms.
export const MIN_PASSWORD_LENGTH = 8;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface AuthFieldErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export function validateEmail(value: string): string | undefined {
  const email = value.trim().toLowerCase();
  if (!email) return "Email is required.";
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
  return undefined;
}

export function validateSignInInput(input: {
  email: string;
  password: string;
}): AuthFieldErrors {
  const fieldErrors: AuthFieldErrors = {};

  const emailError = validateEmail(input.email);
  if (emailError) fieldErrors.email = emailError;

  if (!input.password) {
    fieldErrors.password = "Password is required.";
  }

  return fieldErrors;
}

export function validateSignUpInput(input: {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}): AuthFieldErrors {
  const fieldErrors: AuthFieldErrors = {};

  if (!input.name.trim()) {
    fieldErrors.name = "Full name is required.";
  }

  const emailError = validateEmail(input.email);
  if (emailError) fieldErrors.email = emailError;

  if (!input.password) {
    fieldErrors.password = "Password is required.";
  } else if (input.password.length < MIN_PASSWORD_LENGTH) {
    fieldErrors.password = `Password must contain at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  if (!fieldErrors.password && input.confirmPassword !== input.password) {
    fieldErrors.confirmPassword = "Passwords do not match.";
  }

  return fieldErrors;
}
