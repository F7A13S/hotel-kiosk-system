export function isISODate(value: string) {
  // Basic YYYY-MM-DD check
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function isNonEmpty(value: string | undefined | null) {
  return !!value && value.trim().length > 0;
}
