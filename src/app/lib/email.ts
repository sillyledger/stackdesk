export const EMAIL_MAX_LENGTH = 254

/** Basic format check: something@something.tld, no spaces, at most 254 chars. */
export function isValidEmail(value: string): boolean {
  return value.length <= EMAIL_MAX_LENGTH && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}
