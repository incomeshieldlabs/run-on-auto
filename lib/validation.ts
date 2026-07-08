const publicEmailDomains = new Set([
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
  "aol.com",
]);

export function normalizeWhitespace(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function normalizeCompanyName(value: string) {
  return normalizeWhitespace(value)
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .replace(/\b(llc|inc|ltd|corp|corporation|company|co)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function extractBusinessEmailDomain(email: string) {
  const parts = email.trim().toLowerCase().split("@");
  const domain = parts[1];
  if (!domain || publicEmailDomains.has(domain)) {
    return undefined;
  }
  return domain;
}

export function hasSafeCharacters(value: string) {
  return !/[<>]/.test(value) && !/[\u0000-\u001f]/.test(value);
}

export function validateTextField(input: {
  label: string;
  value: string | undefined;
  min?: number;
  max?: number;
}) {
  const value = normalizeWhitespace(input.value ?? "");
  if (!value) {
    return `${input.label} is required.`;
  }
  if (!hasSafeCharacters(value)) {
    return `${input.label} contains unsupported characters.`;
  }
  if (input.min && value.length < input.min) {
    return `${input.label} must be at least ${input.min} characters.`;
  }
  if (input.max && value.length > input.max) {
    return `${input.label} must be ${input.max} characters or fewer.`;
  }
  return null;
}

export function validateEmailField(email: string | undefined) {
  const value = normalizeWhitespace(email ?? "");
  if (!value) return "Email is required.";
  if (!isValidEmail(value)) return "Enter a valid email address.";
  return null;
}

export function validateEnumValue<T extends string>(
  label: string,
  value: string | undefined,
  allowed: readonly T[],
) {
  if (!value) {
    return `${label} is required.`;
  }
  if (!allowed.includes(value as T)) {
    return `${label} must be one of: ${allowed.join(", ")}.`;
  }
  return null;
}
