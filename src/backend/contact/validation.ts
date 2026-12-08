export const ALLOWED_ENQUIRY_TYPES = [
  'Product Information',
  'Retail Availability',
  'Dealership',
  'Distribution Enquiry',
  'Other',
] as const;

export type EnquiryType = (typeof ALLOWED_ENQUIRY_TYPES)[number];

export interface SanitizedContactInput {
  name: string;
  phone: string;
  email: string;
  enquiryType: EnquiryType;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  data?: SanitizedContactInput;
  errors?: Record<string, string>;
  isSpam?: boolean;
}

export function hasHeaderInjection(value: string): boolean {
  return /[\r\n]/.test(value);
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function normalizeIndianPhone(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  const match = cleaned.match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
  if (!match) {
    return null;
  }
  return `+91${match[1]}`;
}

export function isValidEmail(raw: string): boolean {
  if (!raw || raw.length > 254 || hasHeaderInjection(raw)) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
}

export function validateContactPayload(body: unknown): ValidationResult {
  if (!body || typeof body !== 'object') {
    return {
      valid: false,
      errors: { form: 'Invalid request payload.' },
    };
  }

  const record = body as Record<string, unknown>;

  const honeypot = typeof record.companyFax === 'string' ? record.companyFax.trim() : '';
  if (honeypot.length > 0) {
    return { valid: false, isSpam: true };
  }

  const rawName = typeof record.name === 'string' ? record.name.trim() : '';
  const rawPhone = typeof record.phone === 'string' ? record.phone.trim() : '';
  const rawEmail = typeof record.email === 'string' ? record.email.trim() : '';
  const rawEnquiryType =
    typeof record.enquiryType === 'string' ? record.enquiryType.trim() : '';
  const rawMessage = typeof record.message === 'string' ? record.message.trim() : '';

  const errors: Record<string, string> = {};

  if (!rawName || rawName.length < 2 || rawName.length > 100 || hasHeaderInjection(rawName)) {
    errors.name = 'Please enter a valid full name (2–100 characters).';
  }

  const normalizedPhone = normalizeIndianPhone(rawPhone);
  if (!normalizedPhone) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number (+91).';
  }

  if (!isValidEmail(rawEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (
    !ALLOWED_ENQUIRY_TYPES.includes(rawEnquiryType as EnquiryType) ||
    hasHeaderInjection(rawEnquiryType)
  ) {
    errors.enquiryType = 'Please select a valid enquiry type.';
  }

  if (!rawMessage || rawMessage.length < 5 || rawMessage.length > 2000) {
    errors.message = 'Please enter a message (5–2000 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      name: rawName,
      phone: normalizedPhone!,
      email: rawEmail,
      enquiryType: rawEnquiryType as EnquiryType,
      message: rawMessage,
    },
  };
}
