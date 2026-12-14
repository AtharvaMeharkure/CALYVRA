const SCRIPT_INJECTION_RE =
  /<\s*\/?\s*script\b|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|on(?:load|error|click|mouse\w+|focus|blur|input|submit)\s*=/i;

/**
 * Strips HTML angle brackets, control characters, and trims whitespace.
 * Throws if an explicit script/XSS payload is detected.
 */
export function sanitizeText(
  raw: unknown,
  options: { maxLength: number; fieldName: string }
): string {
  const str = String(raw ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim();

  if (SCRIPT_INJECTION_RE.test(str)) {
    throw new Error(`Invalid characters detected in ${options.fieldName}.`);
  }

  return str
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, options.maxLength);
}

export function isValidOrderNumber(value: string): boolean {
  return /^CAL-\d{8}-\d{4}$/.test(value.trim().toUpperCase());
}

export function isValidSlug(value: string): boolean {
  return /^[a-z0-9-]{2,64}$/.test(value.trim());
}

export const ALLOWED_ORDER_STATUSES = [
  'confirmed',
  'packed',
  'shipped',
  'delivered',
  'cancelled',
] as const;

export type AllowedOrderStatus = (typeof ALLOWED_ORDER_STATUSES)[number];

export function isValidOrderStatus(value: string): value is AllowedOrderStatus {
  return (ALLOWED_ORDER_STATUSES as readonly string[]).includes(value);
}

/**
 * Checks whether the delivery city and PIN code are within Nagpur (440xxx / 441xxx).
 */
export function isNagpurDelivery(city: string, pinCode: string): boolean {
  const normalizedCity = city.trim().toLowerCase();
  const normalizedPin = pinCode.trim();
  const isNagpurCity = normalizedCity === 'nagpur' || normalizedCity === 'nagpur city';
  const isNagpurPin = /^44[01]\d{3}$/.test(normalizedPin);
  return isNagpurCity && isNagpurPin;
}
